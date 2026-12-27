const API = '/api';

// Поскольку customers ещё не реализованы — используем фиксированного
// "гостевого" клиента. Это нормально для MVP.
const CUSTOMER_ID = 1;

let selectedRestaurant = null;
let cart = []; // [{ menuItemId, name, price, quantity }]

const restaurantsView = document.getElementById('restaurants-view');
const menuView = document.getElementById('menu-view');
const confirmationView = document.getElementById('confirmation-view');
const restaurantsList = document.getElementById('restaurants-list');
const menuList = document.getElementById('menu-list');
const restaurantNameEl = document.getElementById('restaurant-name');
const restaurantMetaEl = document.getElementById('restaurant-meta');
const cartIndicator = document.getElementById('cart-indicator');
const checkoutTotalEl = document.getElementById('checkout-total');
const confirmationMessage = document.getElementById('confirmation-message');

function svgDataUrl(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

function getRestaurantCover(restaurant) {
  const cuisine = (restaurant.cuisine || '').toLowerCase();
  const isJapanese = cuisine.includes('japan') || cuisine.includes('sushi');
  const isGeorgian = cuisine.includes('georg');

  if (isJapanese) {
    return svgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#18181b"/>
            <stop offset="100%" stop-color="#3f3f46"/>
          </linearGradient>
        </defs>
        <rect width="600" height="280" fill="url(#bg)"/>
        <circle cx="485" cy="70" r="95" fill="#ea580c" opacity="0.22"/>
        <circle cx="150" cy="145" r="78" fill="#ffffff"/>
        <circle cx="150" cy="145" r="46" fill="#fb7185"/>
        <circle cx="150" cy="145" r="16" fill="#fef3c7"/>
        <circle cx="290" cy="155" r="64" fill="#f4f4f5"/>
        <rect x="242" y="136" width="96" height="38" rx="19" fill="#ea580c"/>
        <text x="380" y="228" fill="#fafafa" font-family="Inter, sans-serif" font-size="26" font-weight="700" opacity="0.85">SUSHI &amp; ROLLS</text>
      </svg>
    `);
  }

  if (isGeorgian) {
    return svgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff3eb"/>
            <stop offset="100%" stop-color="#fed7aa"/>
          </linearGradient>
        </defs>
        <rect width="600" height="280" fill="url(#bg)"/>
        <ellipse cx="220" cy="148" rx="145" ry="86" fill="#d97706" opacity="0.28"/>
        <ellipse cx="220" cy="144" rx="124" ry="70" fill="#fef3c7" stroke="#b45309" stroke-width="8"/>
        <ellipse cx="220" cy="144" rx="54" ry="26" fill="#f59e0b"/>
        <circle cx="220" cy="144" r="16" fill="#fde047"/>
        <path d="M410 76 C450 76, 472 110, 472 150 C472 192, 444 218, 410 218 C376 218, 348 192, 348 150 C348 110, 370 76, 410 76 Z" fill="#ea580c" opacity="0.85"/>
        <text x="385" y="252" fill="#7c2d12" font-family="Inter, sans-serif" font-size="22" font-weight="700" opacity="0.75">WARM KITCHEN</text>
      </svg>
    `);
  }

  return svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280">
      <rect width="600" height="280" fill="#fef3c7"/>
      <circle cx="180" cy="140" r="80" fill="#ea580c" opacity="0.8"/>
      <circle cx="340" cy="140" r="65" fill="#18181b" opacity="0.85"/>
    </svg>
  `);
}

function getDishThumb(item) {
  const name = (item.name || '').toLowerCase();
  let accent = '#ea580c';
  let inner = '#fed7aa';

  if (name.includes('roll') || name.includes('sushi') || name.includes('salmon')) {
    accent = '#fb7185';
    inner = '#ffe4e6';
  } else if (name.includes('khachapuri') || name.includes('bread') || name.includes('cheese')) {
    accent = '#d97706';
    inner = '#fef3c7';
  } else if (name.includes('drink') || name.includes('tea') || name.includes('cola')) {
    accent = '#0d9488';
    inner = '#ccfbf1';
  }

  return svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="20" fill="${inner}"/>
      <circle cx="60" cy="60" r="36" fill="#ffffff"/>
      <circle cx="60" cy="60" r="21" fill="${accent}"/>
      <circle cx="52" cy="52" r="6" fill="#ffffff" opacity="0.75"/>
    </svg>
  `);
}

function getConfirmationBanner(isSuccess) {
  if (isSuccess) {
    return svgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 180">
        <rect width="700" height="180" fill="#ecfdf3"/>
        <circle cx="115" cy="90" r="46" fill="#16a34a"/>
        <path d="M94 92 L110 108 L138 74" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="190" y="84" fill="#14532d" font-family="Inter, sans-serif" font-size="28" font-weight="700">Заказ принят кухней</text>
        <text x="190" y="118" fill="#166534" font-family="Inter, sans-serif" font-size="18">Уже готовим и собираем позиции</text>
      </svg>
    `);
  }

  return svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 180">
      <rect width="700" height="180" fill="#fef2f2"/>
      <circle cx="115" cy="90" r="46" fill="#dc2626"/>
      <path d="M99 74 L131 106 M131 74 L99 106" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
      <text x="190" y="98" fill="#7f1d1d" font-family="Inter, sans-serif" font-size="26" font-weight="700">Не удалось оформить заказ</text>
    </svg>
  `);
}

const ordersView = document.getElementById('orders-view');
const ordersList = document.getElementById('orders-list');
const ordersError = document.getElementById('orders-error');
const STATUSES = ['pending', 'preparing', 'delivering', 'delivered', 'cancelled'];

function showView(view) {
  [restaurantsView, menuView, confirmationView, ordersView].forEach((v) =>
    v.classList.add('hidden'),
  );
  view.classList.remove('hidden');
}

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (count > 0) {
    cartIndicator.textContent = `В заказе: ${count} · ${total} тг`;
    cartIndicator.classList.remove('hidden');
  } else {
    cartIndicator.textContent = '';
    cartIndicator.classList.add('hidden');
  }

  checkoutTotalEl.textContent = `${total} тг`;

  menuList.querySelectorAll('[data-item-id]').forEach((btn) => {
    const id = Number(btn.dataset.itemId);
    const entry = cart.find((i) => i.menuItemId === id);
    btn.textContent = entry ? `Добавить (${entry.quantity})` : 'Добавить';
  });
}

async function loadRestaurants() {
  const res = await fetch(`${API}/restaurants`);
  const restaurants = await res.json();

  restaurantsList.innerHTML = '';
  restaurants.forEach((restaurant) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';

    const cover = document.createElement('img');
    cover.className = 'card-cover';
    cover.src = getRestaurantCover(restaurant);
    cover.alt = restaurant.name;

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = restaurant.name;

    const meta = document.createElement('div');
    meta.className = 'card-meta';

    const cuisine = document.createElement('span');
    cuisine.textContent = restaurant.cuisine;

    const rating = document.createElement('span');
    rating.className = 'rating-badge';
    rating.textContent = `★ ${restaurant.rating}`;

    meta.append(cuisine, rating);
    body.append(title, meta);
    card.append(cover, body);
    card.addEventListener('click', () => openRestaurant(restaurant));
    restaurantsList.appendChild(card);
  });
}

async function openRestaurant(restaurant) {
  selectedRestaurant = restaurant;
  cart = [];
  restaurantNameEl.textContent = restaurant.name;
  restaurantMetaEl.textContent = `${restaurant.cuisine} · ★ ${restaurant.rating}`;
  updateCartUI();

  const res = await fetch(`${API}/menu-items?restaurantId=${restaurant.id}`);
  const items = await res.json();

  menuList.innerHTML = '';
  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'menu-item';

    const left = document.createElement('div');
    left.className = 'menu-item-left';

    const thumb = document.createElement('img');
    thumb.className = 'menu-thumb';
    thumb.src = getDishThumb(item);
    thumb.alt = item.name;

    const info = document.createElement('div');
    const name = document.createElement('div');
    name.className = 'menu-item-name';
    name.textContent = item.name;

    const price = document.createElement('div');
    price.className = 'menu-item-price';
    price.textContent = `${item.price} тг`;
    info.append(name, price);

    left.append(thumb, info);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-add';
    btn.dataset.itemId = String(item.id);
    btn.textContent = 'Добавить';
    btn.addEventListener('click', () => addToCart(item));

    row.append(left, btn);
    menuList.appendChild(row);
  });

  updateCartUI();
  showView(menuView);
}

function addToCart(item) {
  const existing = cart.find((i) => i.menuItemId === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ menuItemId: item.id, name: item.name, price: item.price, quantity: 1 });
  }
  updateCartUI();
}

function renderConfirmation(isSuccess, text) {
  confirmationMessage.innerHTML = '';

  const banner = document.createElement('img');
  banner.className = 'confirmation-banner';
  banner.src = getConfirmationBanner(isSuccess);
  banner.alt = isSuccess ? 'Заказ оформлен' : 'Ошибка оформления';

  const box = document.createElement('div');
  box.className = isSuccess ? 'success-message' : 'error-message';
  box.textContent = text;

  confirmationMessage.append(banner, box);
}

async function checkout() {
  const body = {
    customerId: CUSTOMER_ID,
    restaurantId: selectedRestaurant.id,
    items: cart.map((i) => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
  };

  const res = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (res.status === 201) {
    cart = [];
    updateCartUI();
    renderConfirmation(true, `Заказ №${data.id} оформлен! Статус: ${data.status}`);
  } else {
    renderConfirmation(false, `Ошибка ${res.status}: ${data.error}`);
  }

  showView(confirmationView);
}

document.getElementById('back-button').addEventListener('click', () => {
  showView(restaurantsView);
});

document.getElementById('checkout-button').addEventListener('click', checkout);

document.getElementById('restart-button').addEventListener('click', () => {
  cart = [];
  updateCartUI();
  showView(restaurantsView);
});

function showOrdersError(text) {
  ordersError.textContent = text;
  ordersError.classList.toggle('hidden', !text);
}

// PATCH или DELETE, затем обновляем список и показываем ошибку сервера
async function changeOrder(id, options) {
  const res = await fetch(`${API}/orders/${id}`, options);
  let error = '';
  if (!res.ok) {
    const data = await res.json();
    error = `Ошибка ${res.status}: ${data.error}`;
  }
  await loadOrders();
  showOrdersError(error);
}

async function loadOrders() {
  showOrdersError('');
  const res = await fetch(`${API}/orders`);
  const orders = await res.json();

  ordersList.innerHTML = '';
  if (orders.length === 0) ordersList.textContent = 'Заказов пока нет';

  orders.forEach((order) => {
    const row = document.createElement('div');
    row.className = 'menu-item';

    const title = document.createElement('div');
    title.textContent = `Заказ №${order.id}`;

    const select = document.createElement('select');
    STATUSES.forEach((status) => select.add(new Option(status, status)));
    select.value = order.status;
    select.addEventListener('change', () =>
      changeOrder(order.id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: select.value }),
      }),
    );

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn btn-ghost';
    del.textContent = 'Удалить';
    del.addEventListener('click', () => changeOrder(order.id, { method: 'DELETE' }));

    row.append(title, select, del);
    ordersList.appendChild(row);
  });
}

document.getElementById('orders-button').addEventListener('click', async () => {
  await loadOrders();
  showView(ordersView);
});

document.getElementById('orders-back').addEventListener('click', () => {
  showView(restaurantsView);
});

loadRestaurants();