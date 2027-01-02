import * as Restaurants from "../models/restaurants.model.js";

export async function list(req, res) {
  const { cuisine } = req.query;
  const { rows, total } = await Restaurants.findAll({
    cuisine,
    limit: 100,
    offset: 0,
  });
  res.json({ data: rows, page: 1, limit: 100, total });
}

export async function getOne(req, res) {
  const restaurant = await Restaurants.findById(req.id);
  if (!restaurant) {
    return res.status(404).json({ error: "Restaurant not found" });
  }
  res.json(restaurant);
}

export async function create(req, res) {
  const { name, cuisine } = req.body || {};
  if (!name || !cuisine) {
    return res.status(400).json({ error: "name and cuisine are required" });
  }
  const restaurant = await Restaurants.create({ name, cuisine, rating: 0 });
  res.status(201).json(restaurant);
}

export async function update(req, res) {
  const updated = await Restaurants.update(req.id, req.body || {});
  if (!updated) {
    return res.status(404).json({ error: "Restaurant not found" });
  }
  res.json(updated);
}

export async function remove(req, res) {
  const removed = await Restaurants.remove(req.id);
  if (!removed) {
    return res.status(404).json({ error: "Restaurant not found" });
  }
  res.sendStatus(204);
}
