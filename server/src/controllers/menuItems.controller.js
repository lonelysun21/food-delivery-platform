import * as MenuItems from '../models/menuItems.model.js';

export function list(req, res) {
  const { restaurantId } = req.query;
  res.json(MenuItems.findAll({ restaurantId }));
}

export function getOne(req, res) {
  const item = MenuItems.findById(req.id);
  if (!item) return res.status(404).json({ error: 'Menu item not found' });
  res.json(item);
}

export function create(req, res) {
  const { restaurantId, name, price } = req.body || {};
  if (!restaurantId || !name || price == null) {
    return res
      .status(400)
      .json({ error: 'restaurantId, name and price are required' });
  }
  const item = MenuItems.create({
    restaurantId: Number(restaurantId),
    name,
    price: Number(price),
  });
  res.status(201).json(item);
}

export function update(req, res) {
  const updated = MenuItems.update(req.id, req.body || {});
  if (!updated) return res.status(404).json({ error: 'Menu item not found' });
  res.json(updated);
}

export function remove(req, res) {
  const removed = MenuItems.remove(req.id);
  if (!removed) return res.status(404).json({ error: 'Menu item not found' });
  res.sendStatus(204);
}