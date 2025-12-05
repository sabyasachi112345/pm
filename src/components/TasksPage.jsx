// src/components/TasksPage.jsx
import React from "react";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell, Legend } from "recharts";

const TasksPage = () => {
  const taskData = [
    { name: "Completed", value: 342 },
    { name: "In Progress", value: 58 },
    { name: "Pending", value: 27 },
  ];

  const COLORS = ["#28a745", "#ff9800", "#d32f2f"];

  return (
    <div className="page-container">
      <h1>Completed Tasks</h1>
      <p>Task completion and progress breakdown.</p>

      <div className="chart-section">
        <h3>Task Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={taskData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
              {taskData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TasksPage;
