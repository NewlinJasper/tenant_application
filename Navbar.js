import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div>
        <strong>Task Manager</strong>
      </div>
      {user && (
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          {user.role === "admin" && <Link to="/users">Users</Link>}
          {user.role === "admin" && <Link to="/logs">Activity Logs</Link>}
          <span>
            {user.name} ({user.role})
          </span>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
