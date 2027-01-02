import { pool } from "../db.js";

export async function findAll({ cuisine, limit, offset } = {}) {
  const conditions = [];
  const params = [];

  if (cuisine) {
    params.push(cuisine);
    conditions.push(`cuisine = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const totalResult = await pool.query(
    `SELECT COUNT(*)::int AS total FROM restaurants ${where}`,
    params,
  );

  params.push(limit);
  params.push(offset);

  const rowsResult = await pool.query(
    `SELECT * FROM restaurants ${where}
     ORDER BY id
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );

  return { rows: rowsResult.rows, total: totalResult.rows[0].total };
}

export async function findById(id) {
  const result = await pool.query("SELECT * FROM restaurants WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
}

export async function create({ name, cuisine, rating, latitude, longitude }) {
  const result = await pool.query(
    `INSERT INTO restaurants (name, cuisine, rating, latitude, longitude)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, cuisine, rating ?? 0, latitude ?? null, longitude ?? null],
  );
  return result.rows[0];
}

export async function update(id, fields) {
  const allowed = ["name", "cuisine", "rating", "latitude", "longitude"];
  const keys = Object.keys(fields).filter((k) => allowed.includes(k));
  if (keys.length === 0) return findById(id);

  const setClauses = keys.map((key, i) => `${key} = $${i + 1}`);
  const values = keys.map((key) => fields[key]);
  values.push(id);

  const result = await pool.query(
    `UPDATE restaurants SET ${setClauses.join(", ")} WHERE id = $${values.length} RETURNING *`,
    values,
  );
  return result.rows[0] || null;
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM restaurants WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rowCount > 0;
}

export async function findWithMenu(id) {
  const restaurant = await findById(id);
  if (!restaurant) return null;

  const menu = await pool.query(
    "SELECT * FROM menu_items WHERE restaurant_id = $1 ORDER BY id",
    [id],
  );
  return { ...restaurant, menu_items: menu.rows };
}
