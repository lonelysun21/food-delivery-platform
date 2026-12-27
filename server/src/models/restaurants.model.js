let restaurants = [
  { id: 1, name: "Mama's Kitchen", cuisine: "Georgian", rating: 4.5 },
  { id: 2, name: "Sushi Point", cuisine: "Japanese", rating: 4.8 },
];
let nextId = 3;

export function findAll({ cuisine } = {}) {
  if (!cuisine) return restaurants;
  return restaurants.filter(
    (r) => r.cuisine.toLowerCase() === cuisine.toLowerCase(),
  );
}

export function findById(id) {
  return restaurants.find((r) => r.id === id);
}

export function create(data) {
  const restaurant = { id: nextId++, ...data };
  restaurants.push(restaurant);
  return restaurant;
}

export function update(id, data) {
  const restaurant = findById(id);
  if (!restaurant) return null;
  Object.assign(restaurant, data);
  return restaurant;
}

export function remove(id) {
  const index = restaurants.findIndex((r) => r.id === id);
  if (index === -1) return false;
  restaurants.splice(index, 1);
  return true;
}
