import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";

Modal.setAppElement("#root");

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", status: "", progress: 0, manager: "", phone_number: "", deadline: "" });
  const [editing, setEditing] = useState(null);

  const fetchProjects = async () => {
    const res = await axios.get("http://localhost:5000/api/projects");
    setProjects(res.data);
  };

  useEffect(() => { fetchProjects(); }, []);

  const openModal = (project = null) => {
    if (project) {
      setEditing(project);
      setForm(project);
    } else {
      setEditing(null);
      setForm({ name: "", status: "", progress: 0, manager: "", phone_number: "", deadline: "" });
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await axios.put(`http://localhost:5000/api/projects/${editing.id}`, form);
    } else {
      await axios.post("http://localhost:5000/api/projects", form);
    }
    fetchProjects();
    setModalOpen(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      await axios.delete(`http://localhost:5000/api/projects/${id}`);
      fetchProjects();
    }
  };

  return (
    <div>
      <h2>Projects</h2>
      <button onClick={() => openModal()}>Add Project</button>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr><th>Name</th><th>Status</th><th>Progress</th><th>Manager</th><th>Phone</th><th>Deadline</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {projects.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.status}</td>
              <td>{p.progress}</td>
              <td>{p.manager}</td>
              <td>{p.phone_number}</td>
              <td>{p.deadline}</td>
              <td>
                <button onClick={() => openModal(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal isOpen={modalOpen} onRequestClose={() => setModalOpen(false)}>
        <h2>{editing ? "Edit Project" : "Add Project"}</h2>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} />
        <input placeholder="Progress" type="number" value={form.progress} onChange={e => setForm({ ...form, progress: e.target.value })} />
        <input placeholder="Manager" value={form.manager} onChange={e => setForm({ ...form, manager: e.target.value })} />
        <input placeholder="Phone" value={form.phone_number} onChange={e => setForm({ ...form, phone_number: e.target.value })} />
        <input placeholder="Deadline" type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
        <button onClick={handleSave}>{editing ? "Update" : "Add"}</button>
        <button onClick={() => setModalOpen(false)}>Cancel</button>
      </Modal>
    </div>
  );
};

export default Projects;
