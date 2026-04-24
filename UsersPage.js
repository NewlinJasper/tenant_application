import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");
        setUsers(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load users");
      }
    };
    fetchUsers();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Organization Users</h2>
          {error && <p className="error">{error}</p>}
          {users.map((user) => (
            <div key={user.id} className="task-item">
              <span>
                {user.name} ({user.role})
              </span>
              <span>{user.email}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default UsersPage;
