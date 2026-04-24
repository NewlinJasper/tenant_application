const db = require("../config/db");

const create = async ({ userId, taskId, action }) => {
  await db.execute(
    "INSERT INTO activity_logs (user_id, task_id, action) VALUES (?, ?, ?)",
    [userId, taskId, action]
  );
};

const listByOrganization = async (organizationId) => {
  const [rows] = await db.execute(
    `SELECT al.id, al.user_id, al.task_id, al.action, al.created_at
     FROM activity_logs al
     JOIN tasks t ON t.id = al.task_id
     WHERE t.organization_id = ?
     ORDER BY al.created_at DESC`,
    [organizationId]
  );
  return rows;
};

module.exports = { create, listByOrganization };
