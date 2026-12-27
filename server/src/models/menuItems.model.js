let menuItems = [
  { id: 1, restaurantId: 1, name: 'Khachapuri', price: 2500 },
  { id: 2, restaurantId: 2, name: 'Sushi Roll', price: 3200 },
];
let nextId = 3;

export function findAll({ restaurantId } = {}) {
  if (!restaurantId) return menuItems;
  return menuItems.filter((m) => m.restaurantId === Number(restaurantId));
}

export function findById(id) {
  return menuItems.find((m) => m.id === id);
}

export function create(data) {
  const item = { id: nextId++, ...data };
  menuItems.push(item);
  return item;
}

export function update(id, data) {
  const item = findById(id);
  if (!item) return null;
  Object.assign(item, data);
  return item;
}

export function remove(id) {
  const index = menuItems.findIndex((m) => m.id === id);
  if (index === -1) return false;
  menuItems.splice(index, 1);
  return true;
}