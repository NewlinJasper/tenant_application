const db = require("../config/db");

const create = async (task) => {
  const [result] = await db.execute(
    `INSERT INTO tasks
      (title, description, status, priority, due_date, created_by, assigned_to, organization_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      task.title,
      task.description || null,
      task.status || "Pending",
      task.priority || "Medium",
      task.dueDate || null,
      task.createdBy,
      task.assignedTo || null,
      task.organizationId
    ]
  );
  return result.insertId;
};

const findById = async (id, organizationId) => {
  const [rows] = await db.execute("SELECT * FROM tasks WHERE id = ? AND organization_id = ?", [
    id,
    organizationId
  ]);
  return rows[0] || null;
};

const listByOrganization = async (organizationId, filters = {}) => {
  let query = "SELECT * FROM tasks WHERE organization_id = ?";
  const values = [organizationId];

  if (filters.status) {
    query += " AND status = ?";
    values.push(filters.status);
  }

  if (filters.priority) {
    query += " AND priority = ?";
    values.push(filters.priority);
  }

  query += " ORDER BY created_at DESC";
  const [rows] = await db.execute(query, values);
  return rows;
};

const update = async (id, organizationId, fields) => {
  const [result] = await db.execute(
    `UPDATE tasks
     SET title = ?, description = ?, status = ?, priority = ?, due_date = ?, assigned_to = ?
     WHERE id = ? AND organization_id = ?`,
    [
      fields.title,
      fields.description,
      fields.status,
      fields.priority,
      fields.dueDate,
      fields.assignedTo,
      id,
      organizationId
    ]
  );
  return result.affectedRows > 0;
};

const remove = async (id, organizationId) => {
  const [result] = await db.execute("DELETE FROM tasks WHERE id = ? AND organization_id = ?", [
    id,
    organizationId
  ]);
  return result.affectedRows > 0;
};

module.exports = { create, findById, listByOrganization, update, remove };
