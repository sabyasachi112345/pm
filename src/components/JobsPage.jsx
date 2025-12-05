// src/components/JobsPage.jsx
import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const JobsPage = () => {
  const jobs = [
    { id: 1, title: "Database Backup", priority: "High", status: "Pending" },
    { id: 2, title: "Server Migration", priority: "Medium", status: "Pending" },
    { id: 3, title: "UI Update", priority: "Low", status: "Pending" },
  ];

  const jobData = [
    { priority: "High", count: 12 },
    { priority: "Medium", count: 8 },
    { priority: "Low", count: 7 },
  ];

  return (
    <div className="page-container">
      <h1>Pending Jobs</h1>
      <p>Overview of all pending jobs by priority.</p>

      <div className="chart-section">
        <h3>Jobs by Priority</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={jobData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="priority" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#ff9800" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3>Job List</h3>
      <table className="data-table">
        <thead>
          <tr><th>ID</th><th>Title</th><th>Priority</th><th>Status</th></tr>
        </thead>
        <tbody>
          {jobs.map(j => (
            <tr key={j.id}>
              <td>{j.id}</td>
              <td>{j.title}</td>
              <td>{j.priority}</td>
              <td>{j.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobsPage;
