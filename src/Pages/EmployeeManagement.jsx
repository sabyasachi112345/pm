// // // src/components/EmployeeManagement.jsx
// // import React, { useState } from "react";
// // import html2canvas from "html2canvas";
// // import jsPDF from "jspdf";
// // import "./EmployeeManagement.css";

// // const EmployeeManagement = () => {
// //   const [employees, setEmployees] = useState([]);
// //   const [editingIndex, setEditingIndex] = useState(null);
// //   const [newEmployee, setNewEmployee] = useState({
// //     name: "",
// //     address: "",
// //     phone: "",
// //     email: "",
// //     monthlySalary: "",
// //   });

// //   const handleAdd = () => {
// //     if (!newEmployee.name) return alert("Please enter a name");
// //     setEmployees([...employees, newEmployee]);
// //     setNewEmployee({
// //       name: "",
// //       address: "",
// //       phone: "",
// //       email: "",
// //       monthlySalary: "",
// //     });
// //   };

// //   const handleEdit = (index) => {
// //     setEditingIndex(index);
// //     setNewEmployee(employees[index]);
// //   };

// //   const handleSave = () => {
// //     const updated = [...employees];
// //     updated[editingIndex] = newEmployee;
// //     setEmployees(updated);
// //     setEditingIndex(null);
// //     setNewEmployee({
// //       name: "",
// //       address: "",
// //       phone: "",
// //       email: "",
// //       monthlySalary: "",
// //     });
// //   };

// //   const handleDelete = (index) => {
// //     setEmployees(employees.filter((_, i) => i !== index));
// //   };

// //   const handleExportPDF = () => {
// //     const input = document.getElementById("employeeTable");
// //     html2canvas(input).then((canvas) => {
// //       const pdf = new jsPDF();
// //       const imgData = canvas.toDataURL("image/png");
// //       const imgWidth = 190;
// //       const imgHeight = (canvas.height * imgWidth) / canvas.width;
// //       pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
// //       pdf.save("Employee_Details.pdf");
// //     });
// //   };

// //   const calculateAnnualSalary = (monthlySalary) =>
// //     monthlySalary ? (parseFloat(monthlySalary) * 12).toFixed(2) : "0.00";

// //   return (
// //     <div className="employee-container">
// //       <h2>Employee Management</h2>

// //       {/* Input Form */}
// //       <div className="form-section">
// //         <input
// //           type="text"
// //           placeholder="Name"
// //           value={newEmployee.name}
// //           onChange={(e) =>
// //             setNewEmployee({ ...newEmployee, name: e.target.value })
// //           }
// //         />
// //         <input
// //           type="text"
// //           placeholder="Address"
// //           value={newEmployee.address}
// //           onChange={(e) =>
// //             setNewEmployee({ ...newEmployee, address: e.target.value })
// //           }
// //         />
// //         <input
// //           type="text"
// //           placeholder="Phone No."
// //           value={newEmployee.phone}
// //           onChange={(e) =>
// //             setNewEmployee({ ...newEmployee, phone: e.target.value })
// //           }
// //         />
// //         <input
// //           type="email"
// //           placeholder="Email ID"
// //           value={newEmployee.email}
// //           onChange={(e) =>
// //             setNewEmployee({ ...newEmployee, email: e.target.value })
// //           }
// //         />
// //         <input
// //           type="number"
// //           placeholder="Monthly Salary"
// //           value={newEmployee.monthlySalary}
// //           onChange={(e) =>
// //             setNewEmployee({ ...newEmployee, monthlySalary: e.target.value })
// //           }
// //         />
// //         {editingIndex === null ? (
// //           <button onClick={handleAdd}>Add</button>
// //         ) : (
// //           <button onClick={handleSave}>Save</button>
// //         )}
// //         <button onClick={handleExportPDF}>Export PDF</button>
// //       </div>

// //       {/* Employee Table */}
// //       <div id="employeeTable" className="table-section">
// //         <table>
// //           <thead>
// //             <tr>
// //               <th>SL No</th>
// //               <th>Name</th>
// //               <th>Address</th>
// //               <th>Phone</th>
// //               <th>Email</th>
// //               <th>Monthly Salary</th>
// //               <th>Annual Salary</th>
// //               <th>Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {employees.map((emp, index) => (
// //               <tr key={index}>
// //                 <td>{index + 1}</td>
// //                 <td>{emp.name}</td>
// //                 <td>{emp.address}</td>
// //                 <td>{emp.phone}</td>
// //                 <td>{emp.email}</td>
// //                 <td>{emp.monthlySalary}</td>
// //                 <td>{calculateAnnualSalary(emp.monthlySalary)}</td>
// //                 <td>
// //                   <button onClick={() => handleEdit(index)}>Edit</button>
// //                   <button onClick={() => handleDelete(index)}>Delete</button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EmployeeManagement;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import "./EmployeeManagement.css";

// const API_URL = "http://localhost:5000/employees";

// const EmployeeManagement = () => {
//   const [employees, setEmployees] = useState([]);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [newEmployee, setNewEmployee] = useState({
//     name: "",
//     address: "",
//     phone: "",
//     email: "",
//     monthlySalary: "",
//   });

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       setEmployees(res.data);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//     }
//   };

//   const handleAdd = async () => {
//     if (!newEmployee.name) return alert("Please enter a name");

//     try {
//       // 👇 send data to backend API
//       const res = await axios.post(API_URL, newEmployee);
//       setEmployees([...employees, res.data]);
//       setNewEmployee({
//         name: "",
//         address: "",
//         phone: "",
//         email: "",
//         monthlySalary: "",
//       });
//       alert("✅ Employee added successfully!");
//     } catch (error) {
//       console.error("Error adding employee:", error);
//       alert("❌ Failed to add employee. Check backend console for details.");
//     }
//   };

//   const handleEdit = (index) => {
//     setEditingIndex(index);
//     setNewEmployee(employees[index]);
//   };

//   const handleSave = async () => {
//     const employee = employees[editingIndex];
//     try {
//       await axios.put(`${API_URL}/${employee.id}`, newEmployee);
//       const updated = [...employees];
//       updated[editingIndex] = { ...employee, ...newEmployee };
//       setEmployees(updated);
//       setEditingIndex(null);
//       setNewEmployee({
//         name: "",
//         address: "",
//         phone: "",
//         email: "",
//         monthlySalary: "",
//       });
//     } catch (error) {
//       console.error("Error updating employee:", error);
//     }
//   };

//   const handleDelete = async (index) => {
//     const employee = employees[index];
//     try {
//       await axios.delete(`${API_URL}/${employee.id}`);
//       setEmployees(employees.filter((_, i) => i !== index));
//     } catch (error) {
//       console.error("Error deleting employee:", error);
//     }
//   };

//   const handleExportPDF = () => {
//     const input = document.getElementById("employeeTable");
//     html2canvas(input).then((canvas) => {
//       const pdf = new jsPDF();
//       const imgData = canvas.toDataURL("image/png");
//       const imgWidth = 190;
//       const imgHeight = (canvas.height * imgWidth) / canvas.width;
//       pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
//       pdf.save("Employee_Details.pdf");
//     });
//   };

//   const calculateAnnualSalary = (monthlySalary) =>
//     monthlySalary ? (parseFloat(monthlySalary) * 12).toFixed(2) : "0.00";

//   return (
//     <div className="employee-container">
//       <h2>Employee Management</h2>

//       <div className="form-section">
//         <input
//           type="text"
//           placeholder="Name"
//           value={newEmployee.name}
//           onChange={(e) =>
//             setNewEmployee({ ...newEmployee, name: e.target.value })
//           }
//         />
//         <input
//           type="text"
//           placeholder="Address"
//           value={newEmployee.address}
//           onChange={(e) =>
//             setNewEmployee({ ...newEmployee, address: e.target.value })
//           }
//         />
//         <input
//           type="text"
//           placeholder="Phone No."
//           value={newEmployee.phone}
//           onChange={(e) =>
//             setNewEmployee({ ...newEmployee, phone: e.target.value })
//           }
//         />
//         <input
//           type="email"
//           placeholder="Email ID"
//           value={newEmployee.email}
//           onChange={(e) =>
//             setNewEmployee({ ...newEmployee, email: e.target.value })
//           }
//         />
//         <input
//           type="number"
//           placeholder="Monthly Salary"
//           value={newEmployee.monthlySalary}
//           onChange={(e) =>
//             setNewEmployee({ ...newEmployee, monthlySalary: e.target.value })
//           }
//         />

//         {editingIndex === null ? (
//           <button onClick={handleAdd}>Add</button>
//         ) : (
//           <button onClick={handleSave}>Save</button>
//         )}
//         <button onClick={handleExportPDF}>Export PDF</button>
//       </div>

//       <div id="employeeTable" className="table-section">
//         <table>
//           <thead>
//             <tr>
//               <th>SL No</th>
//               <th>Name</th>
//               <th>Address</th>
//               <th>Phone</th>
//               <th>Email</th>
//               <th>Monthly Salary</th>
//               <th>Annual Salary</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {employees.map((emp, index) => (
//               <tr key={emp.id || index}>
//                 <td>{index + 1}</td>
//                 <td>{emp.name}</td>
//                 <td>{emp.address}</td>
//                 <td>{emp.phone}</td>
//                 <td>{emp.email}</td>
//                 <td>{emp.monthlySalary}</td>
//                 <td>{calculateAnnualSalary(emp.monthlySalary)}</td>
//                 <td>
//                   <button onClick={() => handleEdit(index)}>Edit</button>
//                   <button onClick={() => handleDelete(index)}>Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default EmployeeManagement;



import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import "./EmployeeManagement.css";

Modal.setAppElement("#root");

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", phone: "", email: "", monthlySalary: "" });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error(err);
      setEmployees([]);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  const openModal = (emp = null) => {
    if (emp) {
      setEditingId(emp.id);
      setForm(emp);
    } else {
      setEditingId(null);
      setForm({ name: "", address: "", phone: "", email: "", monthlySalary: "" });
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.email) return alert("Name and Email are required.");
    try {
      if (editingId) {
        const res = await fetch(`http://localhost:5000/api/employees/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });
        const updated = await res.json();
        setEmployees(prev => prev.map(e => e.id === updated.id ? updated : e));
      } else {
        const res = await fetch("http://localhost:5000/api/employees", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });
        const newEmp = await res.json();
        setEmployees(prev => [newEmp, ...prev]);
      }
      setModalOpen(false);
      setForm({ name: "", address: "", phone: "", email: "", monthlySalary: "" });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Save failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await fetch(`http://localhost:5000/api/employees/${id}`, { method: "DELETE" });
      setEmployees(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed.");
    }
  };

  const filteredEmployees = employees.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportCSV = () => {
    const csv = [
      ["Name","Address","Phone","Email","Monthly Salary"],
      ...filteredEmployees.map(e => [e.name,e.address,e.phone,e.email,e.monthlySalary])
    ].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "employees.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="employee-page">
      <h2>Employee Management</h2>

      <div className="employee-controls">
        <input
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button className="btn-add" onClick={() => openModal()}>+ Add Employee</button>
        <button className="btn-export" onClick={exportCSV}>Export CSV</button>
      </div>

      <table className="employee-table">
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Address</th><th>Phone</th><th>Email</th><th>Monthly Salary</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.length === 0 && (
            <tr><td colSpan="7" style={{ textAlign: "center" }}>No employees found.</td></tr>
          )}
          {filteredEmployees.map((emp, idx) => (
            <tr key={emp.id}>
              <td>{idx+1}</td>
              <td>{emp.name}</td>
              <td>{emp.address}</td>
              <td>{emp.phone}</td>
              <td>{emp.email}</td>
              <td>{emp.monthlySalary}</td>
              <td>
                <button className="btn-edit" onClick={() => openModal(emp)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        className="modal"
        overlayClassName="overlay"
      >
        <h3>{editingId ? "Edit Employee" : "Add Employee"}</h3>
        <div className="modal-form">
          <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
          <input placeholder="Address" value={form.address} onChange={e => setForm({...form, address:e.target.value})} />
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} />
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
          <input placeholder="Monthly Salary" type="number" value={form.monthlySalary} onChange={e => setForm({...form, monthlySalary:e.target.value})} />
        </div>
        <div className="modal-actions">
          <button className="btn-save" onClick={handleSave}>{editingId ? "Update" : "Add"}</button>
          <button className="btn-cancel" onClick={() => setModalOpen(false)}>Cancel</button>
        </div>
      </Modal>
    </div>
  );
}
