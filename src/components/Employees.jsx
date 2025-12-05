import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";

Modal.setAppElement("#root");

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", phone: "", email: "", monthlySalary: "" });
  const [editing, setEditing] = useState(null);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:5000/api/employees");
    setEmployees(res.data);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const openModal = (employee = null) => {
    if (employee) {
      setEditing(employee);
      setForm(employee);
    } else {
      setEditing(null);
      setForm({ name: "", address: "", phone: "", email: "", monthlySalary: "" });
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await axios.put(`http://localhost:5000/api/employees/${editing.id}`, form);
    } else {
      await axios.post("http://localhost:5000/api/employees", form);
    }
    fetchEmployees();
    setModalOpen(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      fetchEmployees();
    }
  };

  return (
    <div>
      <h2>Employees</h2>
      <button onClick={() => openModal()}>Add Employee</button>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr><th>Name</th><th>Address</th><th>Phone</th><th>Email</th><th>Salary</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.address}</td>
              <td>{e.phone}</td>
              <td>{e.email}</td>
              <td>{e.monthlySalary}</td>
              <td>
                <button onClick={() => openModal(e)}>Edit</button>
                <button onClick={() => handleDelete(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal isOpen={modalOpen} onRequestClose={() => setModalOpen(false)}>
        <h2>{editing ? "Edit Employee" : "Add Employee"}</h2>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Salary" value={form.monthlySalary} onChange={e => setForm({ ...form, monthlySalary: e.target.value })} />
        <button onClick={handleSave}>{editing ? "Update" : "Add"}</button>
        <button onClick={() => setModalOpen(false)}>Cancel</button>
      </Modal>
    </div>
  );
};

export default Employees;
