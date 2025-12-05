// src/components/DPR.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";
import "./DPR.css";

Modal.setAppElement("#root");

const DPR = () => {
  const [reports, setReports] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ date: "", project: "", progress: 0, description: "" });
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch DPR reports
  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dpr_reports");
      setReports(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch reports");
    }
  };

  useEffect(() => { fetchReports(); }, []);

  const openModal = (report = null) => {
    if (report) {
      setEditing(report);
      setForm(report);
    } else {
      setEditing(null);
      setForm({ date: "", project: "", progress: 0, description: "" });
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.date || !form.project || !form.description) {
      return alert("Please fill all required fields");
    }

    try {
      if (editing) {
        await axios.put(`http://localhost:5000/api/dpr_reports/${editing.id}`, form);
        alert("✅ Report updated!");
      } else {
        await axios.post("http://localhost:5000/api/dpr_reports", form);
        alert("✅ Report added!");
      }
      fetchReports();
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save report");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/dpr_reports/${id}`);
      fetchReports();
      alert("✅ Report deleted!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete report");
    }
  };

  // Filter reports based on search
  const filteredReports = reports.filter(r =>
    r.project.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dpr-container">
      <h2>DPR Reports</h2>

      <div className="dpr-controls">
        <input
          type="text"
          placeholder="Search by project..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="btn-add" onClick={() => openModal()}>Add Report</button>
      </div>

      <table className="dpr-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Project</th>
            <th>Progress</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredReports.map(r => (
            <tr key={r.id}>
              <td>{r.date}</td>
              <td>{r.project}</td>
              <td>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${r.progress}%` }}>{r.progress}%</div>
                </div>
              </td>
              <td>{r.description}</td>
              <td>
                <button className="btn-edit" onClick={() => openModal(r)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        className="dpr-modal"
        overlayClassName="dpr-modal-overlay"
      >
        <h2>{editing ? "Edit DPR Report" : "Add DPR Report"}</h2>
        <div className="modal-form">
          <label>Date *</label>
          <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />

          <label>Project *</label>
          <input placeholder="Project" value={form.project} onChange={e => setForm({ ...form, project: e.target.value })} />

          <label>Progress (%)</label>
          <input type="number" min="0" max="100" value={form.progress} onChange={e => setForm({ ...form, progress: e.target.value })} />

          <label>Description *</label>
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>

        <div className="modal-actions">
          <button className="btn-save" onClick={handleSave}>{editing ? "Update" : "Add"}</button>
          <button className="btn-cancel" onClick={() => setModalOpen(false)}>Cancel</button>
        </div>
      </Modal>
    </div>
  );
};

export default DPR;
