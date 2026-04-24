const db = require("../config/db");

const findByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0] || null;
};

const findById = async (id) => {
  const [rows] = await db.execute(
    "SELECT id, name, email, role, organization_id, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
};

const create = async ({ name, email, passwordHash, role, organizationId }) => {
  const [result] = await db.execute(
    "INSERT INTO users (name, email, password_hash, role, organization_id) VALUES (?, ?, ?, ?, ?)",
    [name, email, passwordHash, role, organizationId]
  );
  return result.insertId;
};

const getByOrganization = async (organizationId) => {
  const [rows] = await db.execute(
    "SELECT id, name, email, role, organization_id, created_at FROM users WHERE organization_id = ? ORDER BY created_at DESC",
    [organizationId]
  );
  return rows;
};

module.exports = { findByEmail, findById, create, getByOrganization };
