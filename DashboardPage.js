import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import api from "../services/api";

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks", {
        params: {
          status: filters.status || undefined,
          priority: filters.priority || undefined
        }
      });
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters.status, filters.priority]);

  const createTask = async (data) => {
    try {
      await api.post("/tasks", data);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const updateTask = async (data) => {
    try {
      await api.put(`/tasks/${editingTask.id}`, data);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        {error && <p className="error">{error}</p>}
        <div className="card row">
          <select value={filters.status} onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}>
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value }))}
          >
            <option value="">All Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <TaskForm
          onSubmit={editingTask ? updateTask : createTask}
          initialValue={
            editingTask
              ? {
                  title: editingTask.title,
                  description: editingTask.description || "",
                  status: editingTask.status,
                  priority: editingTask.priority,
                  dueDate: editingTask.due_date ? editingTask.due_date.split("T")[0] : "",
                  assignedTo: editingTask.assigned_to || ""
                }
              : undefined
          }
          submitLabel={editingTask ? "Update" : "Create"}
        />
        {editingTask && (
          <button className="secondary" onClick={() => setEditingTask(null)}>
            Cancel Edit
          </button>
        )}
        <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={deleteTask} />
      </div>
    </>
  );
};

export default DashboardPage;
