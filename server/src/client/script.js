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
const cartIndicator = document.getElementById('cart-indicator');
const confirmationMessage = document.getElementById('confirmation-message');

function showView(view) {
  [restaurantsView, menuView, confirmationView].forEach((v) =>
    v.classList.add('hidden'),
  );
  view.classList.remove('hidden');
}

function updateCartIndicator() {
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  cartIndicator.textContent = count > 0 ? `В заказе: ${count}` : '';
}

async function loadRestaurants() {
  const res = await fetch(`${API}/restaurants`);
  const restaurants = await res.json();

  restaurantsList.innerHTML = '';
  restaurants.forEach((restaurant) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.textContent = `${restaurant.name} — ${restaurant.cuisine} (★ ${restaurant.rating})`;
    card.addEventListener('click', () => openRestaurant(restaurant));
    restaurantsList.appendChild(card);
  });
}

async function openRestaurant(restaurant) {
  selectedRestaurant = restaurant;
  cart = [];
  updateCartIndicator();
  restaurantNameEl.textContent = restaurant.name;

  const res = await fetch(`${API}/menu-items?restaurantId=${restaurant.id}`);
  const items = await res.json();

  menuList.innerHTML = '';
  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'menu-item';
    row.innerHTML = `
      <span>${item.name} — ${item.price} тг</span>
      <button data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">
        Добавить
      </button>
    `;
    row.querySelector('button').addEventListener('click', (e) => {
      addToCart(item);
    });
    menuList.appendChild(row);
  });

  showView(menuView);
}

function addToCart(item) {
  const existing = cart.find((i) => i.menuItemId === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ menuItemId: item.id, name: item.name, price: item.price, quantity: 1 });
  }
  updateCartIndicator();
}

async function checkout() {
  if (cart.length === 0) {
    confirmationMessage.innerHTML =
      '<div class="error-message">Добавьте хотя бы одно блюдо в заказ</div>';
    showView(confirmationView);
    return;
  }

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
    confirmationMessage.innerHTML = `
      <div class="success-message">
        Заказ №${data.id} оформлен! Статус: ${data.status}
      </div>
    `;
  } else {
    confirmationMessage.innerHTML = `
      <div class="error-message">Ошибка ${res.status}: ${data.error}</div>
    `;
  }

  showView(confirmationView);
}

document.getElementById('back-button').addEventListener('click', () => {
  showView(restaurantsView);
});

document.getElementById('checkout-button').addEventListener('click', checkout);

document.getElementById('restart-button').addEventListener('click', () => {
  cart = [];
  updateCartIndicator();
  showView(restaurantsView);
});

loadRestaurants();