import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

const ActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await api.get("/activity-logs");
        setLogs(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load logs");
      }
    };
    fetchLogs();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Activity Logs</h2>
          {error && <p className="error">{error}</p>}
          {logs.map((log) => (
            <div key={log.id} className="task-item">
              <span>
                Task #{log.task_id} - {log.action}
              </span>
              <small>
                User #{log.user_id} at {new Date(log.created_at).toLocaleString()}
              </small>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ActivityLogsPage;
