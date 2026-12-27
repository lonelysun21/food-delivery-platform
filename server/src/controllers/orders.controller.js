import * as Orders from "../models/orders.model.js";

const VALID_STATUSES = [
  "pending",
  "preparing",
  "delivering",
  "delivered",
  "cancelled",
];

export function list(req, res) {
  const { status, customerId } = req.query;
  res.json(Orders.findAll({ status, customerId }));
}

export function getOne(req, res) {
  const order = Orders.findById(req.id); // req.id уже проверен middleware
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
}

export function create(req, res) {
  const { customerId, restaurantId, items } = req.body || {};

  if (
    !customerId ||
    !restaurantId ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({
      error:
        "customerId, restaurantId and a non-empty items array are required",
    });
  }

  const order = Orders.create({
    customerId: Number(customerId),
    restaurantId: Number(restaurantId),
    items,
  });
  res.status(201).json(order);
}

export function update(req, res) {
  const data = req.body || {};

  if (data.status && !VALID_STATUSES.includes(data.status)) {
    return res.status(400).json({
      error: `status must be one of: ${VALID_STATUSES.join(", ")}`,
    });
  }

  const updated = Orders.update(req.id, data);
  if (!updated) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(updated);
}

export function remove(req, res) {
  const removed = Orders.remove(req.id);
  if (!removed) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.sendStatus(204);
}
