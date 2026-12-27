let orders = [
  {
    id: 1,
    customerId: 1,
    restaurantId: 1,
    courierId: null,
    items: [{ menuItemId: 1, quantity: 2 }],
    status: "pending",
    createdAt: new Date().toISOString(),
  },
];
let nextId = 2;

export function findAll({ status, customerId } = {}) {
  let result = orders;
  if (status) {
    result = result.filter((o) => o.status === status);
  }
  if (customerId) {
    result = result.filter((o) => o.customerId === Number(customerId));
  }
  return result;
}

export function findById(id) {
  return orders.find((o) => o.id === id);
}

export function create(data) {
  const order = {
    id: nextId++,
    status: "pending",
    courierId: null,
    createdAt: new Date().toISOString(),
    ...data,
  };
  orders.push(order);
  return order;
}

export function update(id, data) {
  const order = findById(id);
  if (!order) return null;
  Object.assign(order, data);
  return order;
}

export function remove(id) {
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return false;
  orders.splice(index, 1);
  return true;
}
