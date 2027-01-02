import { pool } from "../db.js";

export async function findAll({ restaurantId, limit, offset } = {}) {
  const conditions = [];
  const params = [];

  if (restaurantId) {
    params.push(restaurantId);
    conditions.push(`restaurant_id = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const totalResult = await pool.query(
    `SELECT COUNT(*)::int AS total FROM menu_items ${where}`,
    params,
  );

  params.push(limit);
  params.push(offset);

  const rowsResult = await pool.query(
    `SELECT * FROM menu_items ${where}
     ORDER BY id
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );

  return { rows: rowsResult.rows, total: totalResult.rows[0].total };
}

export async function findById(id) {
  const result = await pool.query("SELECT * FROM menu_items WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
}

export async function create({ restaurantId, name, price }) {
  const result = await pool.query(
    `INSERT INTO menu_items (restaurant_id, name, price)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [restaurantId, name, price],
  );
  return result.rows[0];
}

export async function update(id, fields) {
  const allowed = ["name", "price", "restaurant_id"];
  const keys = Object.keys(fields).filter((k) => allowed.includes(k));
  if (keys.length === 0) return findById(id);

  const setClauses = keys.map((key, i) => `${key} = $${i + 1}`);
  const values = keys.map((key) => fields[key]);
  values.push(id);

  const result = await pool.query(
    `UPDATE menu_items SET ${setClauses.join(", ")} WHERE id = $${values.length} RETURNING *`,
    values,
  );
  return result.rows[0] || null;
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM menu_items WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rowCount > 0;
}
