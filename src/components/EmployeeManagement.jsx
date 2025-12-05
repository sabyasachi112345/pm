// src/components/EmployeeManagement.jsx
import React, { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./EmployeeManagement.css";

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    monthlySalary: "",
  });

  const handleAdd = () => {
    if (!newEmployee.name) return alert("Please enter a name");
    setEmployees([...employees, newEmployee]);
    setNewEmployee({
      name: "",
      address: "",
      phone: "",
      email: "",
      monthlySalary: "",
    });
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setNewEmployee(employees[index]);
  };

  const handleSave = () => {
    const updated = [...employees];
    updated[editingIndex] = newEmployee;
    setEmployees(updated);
    setEditingIndex(null);
    setNewEmployee({
      name: "",
      address: "",
      phone: "",
      email: "",
      monthlySalary: "",
    });
  };

  const handleDelete = (index) => {
    setEmployees(employees.filter((_, i) => i !== index));
  };

  const handleExportPDF = () => {
    const input = document.getElementById("employeeTable");
    html2canvas(input).then((canvas) => {
      const pdf = new jsPDF();
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      pdf.save("Employee_Details.pdf");
    });
  };

  const calculateAnnualSalary = (monthlySalary) =>
    monthlySalary ? (parseFloat(monthlySalary) * 12).toFixed(2) : "0.00";

  return (
    <div className="employee-container">
      <h2>Employee Management</h2>

      {/* Input Form */}
      <div className="form-section">
        <input
          type="text"
          placeholder="Name"
          value={newEmployee.name}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, name: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Address"
          value={newEmployee.address}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, address: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Phone No."
          value={newEmployee.phone}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, phone: e.target.value })
          }
        />
        <input
          type="email"
          placeholder="Email ID"
          value={newEmployee.email}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, email: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Monthly Salary"
          value={newEmployee.monthlySalary}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, monthlySalary: e.target.value })
          }
        />
        {editingIndex === null ? (
          <button onClick={handleAdd}>Add</button>
        ) : (
          <button onClick={handleSave}>Save</button>
        )}
        <button onClick={handleExportPDF}>Export PDF</button>
      </div>

      {/* Employee Table */}
      <div id="employeeTable" className="table-section">
        <table>
          <thead>
            <tr>
              <th>SL No</th>
              <th>Name</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Monthly Salary</th>
              <th>Annual Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{emp.name}</td>
                <td>{emp.address}</td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>
                <td>{emp.monthlySalary}</td>
                <td>{calculateAnnualSalary(emp.monthlySalary)}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeManagement;
