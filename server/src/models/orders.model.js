import { pool } from "../db.js";

export async function findAll({ status, customerName, limit, offset } = {}) {
  const conditions = [];
  const params = [];

  if (status) {
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }
  if (customerName) {
    params.push(customerName);
    conditions.push(`customer_name = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const totalResult = await pool.query(
    `SELECT COUNT(*)::int AS total FROM orders ${where}`,
    params,
  );

  params.push(limit);
  params.push(offset);

  const rowsResult = await pool.query(
    `SELECT * FROM orders ${where}
     ORDER BY id
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );

  return { rows: rowsResult.rows, total: totalResult.rows[0].total };
}

export async function findById(id) {
  const result = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
  return result.rows[0] || null;
}

// Join example: order + its line items + menu item names/prices
export async function findWithItems(id) {
  const order = await findById(id);
  if (!order) return null;

  const items = await pool.query(
    `SELECT oi.id, oi.quantity, mi.id AS menu_item_id, mi.name, mi.price
     FROM order_items oi
     JOIN menu_items mi ON mi.id = oi.menu_item_id
     WHERE oi.order_id = $1
     ORDER BY oi.id`,
    [id],
  );
  return { ...order, items: items.rows };
}

// Creates an order + its order_items in one transaction
export async function create({
  restaurantId,
  customerName,
  courierName,
  deliveryAddress,
  items,
}) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const orderResult = await client.query(
      `INSERT INTO orders (restaurant_id, customer_name, courier_name, delivery_address)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [restaurantId, customerName, courierName ?? null, deliveryAddress],
    );
    const order = orderResult.rows[0];

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (order_id, menu_item_id, quantity)
         VALUES ($1, $2, $3)`,
        [order.id, item.menuItemId, item.quantity],
      );
    }

    await client.query("COMMIT");
    return order;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function update(id, fields) {
  const allowed = [
    "status",
    "courier_name",
    "restaurant_id",
    "delivery_address",
  ];
  const keys = Object.keys(fields).filter((k) => allowed.includes(k));
  if (keys.length === 0) return findById(id);

  const setClauses = keys.map((key, i) => `${key} = $${i + 1}`);
  const values = keys.map((key) => fields[key]);
  values.push(id);

  const result = await pool.query(
    `UPDATE orders SET ${setClauses.join(", ")} WHERE id = $${values.length} RETURNING *`,
    values,
  );
  return result.rows[0] || null;
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM orders WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rowCount > 0;
}
