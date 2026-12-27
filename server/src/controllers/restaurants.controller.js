import * as Restaurants from "../models/restaurants.model.js";

export function list(req, res) {
  const { cuisine } = req.query;
  res.json(Restaurants.findAll({ cuisine }));
}

export function getOne(req, res) {
  const restaurant = Restaurants.findById(req.id);
  if (!restaurant) {
    return res.status(404).json({ error: "Restaurant not found" });
  }
  res.json(restaurant);
}

export function create(req, res) {
  const { name, cuisine } = req.body || {};
  if (!name || !cuisine) {
    return res.status(400).json({ error: "name and cuisine are required" });
  }
  const restaurant = Restaurants.create({ name, cuisine, rating: 0 });
  res.status(201).json(restaurant);
}

export function update(req, res) {
  const updated = Restaurants.update(req.id, req.body || {});
  if (!updated) {
    return res.status(404).json({ error: "Restaurant not found" });
  }
  res.json(updated);
}

export function remove(req, res) {
  const removed = Restaurants.remove(req.id);
  if (!removed) {
    return res.status(404).json({ error: "Restaurant not found" });
  }
  res.sendStatus(204);
}
