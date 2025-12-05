// src/pages/DashboardPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FolderKanban,
  CheckCircle,
  Clock,
  Loader2,
  IndianRupee,
  Users,
} from "lucide-react";
import "./DashboardPage.css";

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // ------------------ FETCH PROJECTS ------------------
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("http://localhost:5000/api/projects");
      setProjects(data);
      setLoading(false);
    } catch (err) {
      console.error("Fetch Projects Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ------------------ COUNTERS ------------------
  const total = projects.length;
  const ongoing = projects.filter((p) => p.status === "Ongoing").length;
  const inProgress = projects.filter((p) => p.status === "In Progress").length;
  const completed = projects.filter((p) => p.status === "Completed").length;

  const totalValue = projects.reduce((sum, p) => sum + Number(p.value || 0), 0);
  const highValue = projects.filter((p) => Number(p.value) > 1000000).length;

  // Manager count
  const managerCount = {};
  projects.forEach((p) => {
    if (!managerCount[p.manager]) managerCount[p.manager] = 0;
    managerCount[p.manager]++;
  });

  // Client count
  const clientCount = {};
  projects.forEach((p) => {
    if (!clientCount[p.client]) clientCount[p.client] = 0;
    clientCount[p.client]++;
  });

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px", fontSize: "18px" }}>
        <Loader2 size={40} className="spin" /> Loading Projects...
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">📊 Project Dashboard</h1>

      {/* STAT CARDS */}
      <div className="stats-grid">
        <div className="stat-card stat-total">
          <FolderKanban size={28} />
          <h3>Total Projects</h3>
          <p>{total}</p>
        </div>

        <div className="stat-card stat-ongoing">
          <Clock size={28} />
          <h3>Ongoing</h3>
          <p>{ongoing}</p>
        </div>

        <div className="stat-card stat-progress">
          <Loader2 size={28} />
          <h3>In Progress</h3>
          <p>{inProgress}</p>
        </div>

        <div className="stat-card stat-completed">
          <CheckCircle size={28} />
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>

        <div className="stat-card stat-value">
          <IndianRupee size={28} />
          <h3>Total Value</h3>
          <p>₹ {totalValue.toLocaleString()}</p>
        </div>

        <div className="stat-card stat-highvalue">
          <IndianRupee size={28} />
          <h3>High Value (&gt; 10L)</h3>
          <p>{highValue}</p>
        </div>
      </div>

      {/* MANAGER SECTION */}
      <h2 className="section-title">👨‍💼 Manager Wise Project Count</h2>
      <div className="table-wrapper">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Manager</th>
              <th>Total Projects</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(managerCount).map(([manager, count]) => (
              <tr key={manager}>
                <td>{manager || "—"}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CLIENT SECTION */}
      <h2 className="section-title">🏢 Client Wise Project Count</h2>
      <div className="table-wrapper">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Client</th>
              <th>Total Projects</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(clientCount).map(([client, count]) => (
              <tr key={client}>
                <td>{client || "—"}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
