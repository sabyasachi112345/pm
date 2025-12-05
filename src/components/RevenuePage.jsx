// src/components/RevenuePage.jsx
import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const RevenuePage = () => {
  const revenueData = [
    { month: "Jan", revenue: 150000 },
    { month: "Feb", revenue: 180000 },
    { month: "Mar", revenue: 210000 },
    { month: "Apr", revenue: 190000 },
    { month: "May", revenue: 220000 },
    { month: "Jun", revenue: 240000 },
  ];

  return (
    <div className="page-container">
      <h1>Total Revenue Overview</h1>
      <p>Track monthly revenue and growth trends.</p>

      <div className="chart-section">
        <h3>Revenue Growth (USD)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid stroke="#ddd" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#28a745" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenuePage;
