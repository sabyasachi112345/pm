import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";

Modal.setAppElement("#root");

const Executions = () => {
  const [executions, setExecutions] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    projectName: "",
    status: "",
    quoteStep: "",
    client: "",
    manager: "",
    location: "",
    value: ""
  });
  const [editing, setEditing] = useState(null);

  const fetchExecutions = async () => {
    const res = await axios.get("http://localhost:5000/api/executions");
    setExecutions(res.data);
  };

  useEffect(() => { fetchExecutions(); }, []);

  const openModal = (execution = null) => {
    if (execution) {
      setEditing(execution);
      setForm(execution);
    } else {
      setEditing(null);
      setForm({
        projectName: "",
        status: "",
        quoteStep: "",
        client: "",
        manager: "",
        location: "",
        value: ""
      });
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await axios.put(`http://localhost:5000/api/executions/${editing.id}`, form);
    } else {
      await axios.post("http://localhost:5000/api/executions", form);
    }
    fetchExecutions();
    setModalOpen(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this execution?")) {
      await axios.delete(`http://localhost:5000/api/executions/${id}`);
      fetchExecutions();
    }
  };

  return (
    <div>
      <h2>Executions</h2>
      <button onClick={() => openModal()}>Add Execution</button>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Project Name</th>
            <th>Status</th>
            <th>Quote Step</th>
            <th>Client</th>
            <th>Manager</th>
            <th>Location</th>
            <th>Value</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {executions.map(e => (
            <tr key={e.id}>
              <td>{e.projectName}</td>
              <td>{e.status}</td>
              <td>{e.quoteStep}</td>
              <td>{e.client}</td>
              <td>{e.manager}</td>
              <td>{e.location}</td>
              <td>{e.value}</td>
              <td>
                <button onClick={() => openModal(e)}>Edit</button>
                <button onClick={() => handleDelete(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal isOpen={modalOpen} onRequestClose={() => setModalOpen(false)}>
        <h2>{editing ? "Edit Execution" : "Add Execution"}</h2>
        <input placeholder="Project Name" value={form.projectName} onChange={e => setForm({ ...form, projectName: e.target.value })} />
        <input placeholder="Status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} />
        <input placeholder="Quote Step" value={form.quoteStep} onChange={e => setForm({ ...form, quoteStep: e.target.value })} />
        <input placeholder="Client" value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} />
        <input placeholder="Manager" value={form.manager} onChange={e => setForm({ ...form, manager: e.target.value })} />
        <input placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
        <input placeholder="Value" type="number" value={form.value} onChange={e => setForm({ ...form, value: e.target.value })} />
        <button onClick={handleSave}>{editing ? "Update" : "Add"}</button>
        <button onClick={() => setModalOpen(false)}>Cancel</button>
      </Modal>
    </div>
  );
};

export default Executions;
