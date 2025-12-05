// src/components/EmployeesPage.jsx
import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const EmployeesPage = () => {
  const employees = [
    { id: 1, name: "John Doe", role: "Software Engineer", department: "Development", salary: "$80,000" },
    { id: 2, name: "Jane Smith", role: "UI/UX Designer", department: "Design", salary: "$70,000" },
    { id: 3, name: "Michael Brown", role: "Project Manager", department: "Management", salary: "$95,000" },
    { id: 4, name: "Emily Johnson", role: "QA Tester", department: "Quality", salary: "$65,000" },
  ];

  const deptData = [
    { department: "Development", employees: 45 },
    { department: "Design", employees: 18 },
    { department: "Quality", employees: 25 },
    { department: "Management", employees: 12 },
  ];

  return (
    <div className="page-container">
      <h1>Employees Overview</h1>
      <p>List of all employees in the organization.</p>

      <div className="chart-section">
        <h3>Employees by Department</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={deptData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="department" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="employees" fill="#2b9348" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3>Employee Directory</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Role</th><th>Department</th><th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeesPage;
