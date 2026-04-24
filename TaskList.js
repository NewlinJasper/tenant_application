import React from "react";
import { useAuth } from "../context/AuthContext";

const TaskList = ({ tasks, onEdit, onDelete }) => {
  const { user } = useAuth();
  return (
    <div className="card">
      <h3>Tasks</h3>
      {tasks.length === 0 && <p>No tasks found.</p>}
      {tasks.map((task) => {
        const canMutate = user.role === "admin" || user.id === task.created_by;
        return (
          <div key={task.id} className="task-item">
            <div>
              <strong>{task.title}</strong> | {task.status} | {task.priority}
              <p>{task.description}</p>
              <small>
                Due: {task.due_date ? new Date(task.due_date).toLocaleDateString() : "N/A"} | Created by: {task.created_by}
              </small>
            </div>
            {canMutate && (
              <div className="row">
                <button onClick={() => onEdit(task)}>Edit</button>
                <button onClick={() => onDelete(task.id)}>Delete</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;
