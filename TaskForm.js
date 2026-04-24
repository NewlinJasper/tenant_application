import React, { useState } from "react";

const TaskForm = ({ onSubmit, initialValue, submitLabel = "Save" }) => {
  const [form, setForm] = useState(
    initialValue || {
      title: "",
      description: "",
      status: "Pending",
      priority: "Medium",
      dueDate: "",
      assignedTo: ""
    }
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      assignedTo: form.assignedTo ? Number(form.assignedTo) : null
    });
    if (!initialValue) {
      setForm({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        dueDate: "",
        assignedTo: ""
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>{submitLabel} Task</h3>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
      <div className="row">
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
      <input name="dueDate" type="date" value={form.dueDate || ""} onChange={handleChange} />
      <input
        name="assignedTo"
        type="number"
        value={form.assignedTo || ""}
        onChange={handleChange}
        placeholder="Assign to user ID (optional)"
      />
      <button type="submit">{submitLabel}</button>
    </form>
  );
};

export default TaskForm;
