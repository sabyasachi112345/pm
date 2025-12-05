// // src/components/AddProjectModal.jsx
// import React, { useState } from "react";
// import { XCircle } from "lucide-react";
// import "./AddProjectModal.css";

// export default function AddProjectModal({ open, onClose, onAdd }) {
//   const [form, setForm] = useState({
//     projectName: "",
//     status: "Ongoing",
//     client: "",
//     manager: "",
//     location: "",
//     value: "",
//     quoteStep: "",
//   });

//   if (!open) return null;

//   const statusOptions = ["Ongoing", "In Progress", "Completed"];

//   const handleChange = (field, value) => {
//     setForm({ ...form, [field]: value });
//   };

//   const handleSave = () => {
//     onAdd({
//       id: Date.now(),
//       ...form,
//     });
//     onClose();
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-box">
//         {/* HEADER */}
//         <div className="modal-header">
//           <h2>Add Project</h2>
//           <button className="close-btn" onClick={onClose}>
//             <XCircle size={26} />
//           </button>
//         </div>

//         {/* FORM BODY */}
//         <div className="modal-body">
//           <label>Project Name</label>
//           <input
//             value={form.projectName}
//             onChange={(e) => handleChange("projectName", e.target.value)}
//             placeholder="Enter Project Name"
//           />

//           <label>Status</label>
//           <select
//             value={form.status}
//             onChange={(e) => handleChange("status", e.target.value)}
//           >
//             {statusOptions.map((s) => (
//               <option key={s} value={s}>
//                 {s}
//               </option>
//             ))}
//           </select>

//           <label>Client</label>
//           <input
//             value={form.client}
//             onChange={(e) => handleChange("client", e.target.value)}
//             placeholder="Enter Client Name"
//           />

//           <label>Manager</label>
//           <input
//             value={form.manager}
//             onChange={(e) => handleChange("manager", e.target.value)}
//             placeholder="Enter Manager Name"
//           />

//           <label>Location</label>
//           <input
//             value={form.location}
//             onChange={(e) => handleChange("location", e.target.value)}
//             placeholder="Enter Location"
//           />

//           <label>Value (₹)</label>
//           <input
//             value={form.value}
//             onChange={(e) => handleChange("value", e.target.value)}
//             placeholder="Enter Value"
//           />

//           <label>Quote Step</label>
//           <input
//             value={form.quoteStep}
//             onChange={(e) => handleChange("quoteStep", e.target.value)}
//             placeholder="Enter Quote Step"
//           />
//         </div>

//         {/* ACTIONS */}
//         <div className="modal-actions">
//           <button className="btn-save" onClick={handleSave}>
//             Save
//           </button>
//           <button className="btn-cancel" onClick={onClose}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/components/AddProjectModal.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { XCircle } from "lucide-react";

export default function AddProjectModal({ open, onClose, onSaved, editProject }) {
  const [form, setForm] = useState({
    projectName: "",
    status: "Ongoing",
    client: "",
    manager: "",
    location: "",
    value: "",
    quoteStep: ""
  });

  const statusOptions = ["Ongoing", "In Progress", "Completed"];

  useEffect(() => {
    if (editProject) {
      setForm({
        projectName: editProject.projectName || "",
        status: editProject.status || "Ongoing",
        client: editProject.client || "",
        manager: editProject.manager || "",
        location: editProject.location || "",
        value: editProject.value || "",
        quoteStep: editProject.quoteStep || ""
      });
    } else {
      setForm({
        projectName: "",
        status: "Ongoing",
        client: "",
        manager: "",
        location: "",
        value: "",
        quoteStep: ""
      });
    }
  }, [editProject]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProject) {
        const { data } = await axios.put(`http://localhost:5000/api/projects/${editProject.id}`, form);
        onSaved(data);
      } else {
        const { data } = await axios.post("http://localhost:5000/api/projects", form);
        onSaved(data);
      }
      onClose();
    } catch (err) {
      console.error("Project Save Error:", err);
      alert("Failed to save project");
    }
  };

  if (!open) return null;

  return (
    <>
      <div style={styles.backdrop}>
        <div style={styles.modal}>
          {/* Close Button */}
          <button style={styles.closeBtn} onClick={onClose}>
            <XCircle size={26} />
          </button>

          {/* Title */}
          <h2 style={styles.title}>{editProject ? "Edit Project" : "Add Project"}</h2>

          {/* Form */}
          <form style={styles.form} onSubmit={handleSubmit}>
            <label style={styles.label}>Project Name</label>
            <input
              name="projectName"
              value={form.projectName}
              onChange={handleChange}
              placeholder="Enter Project Name"
              required
              style={styles.input}
            />

            <label style={styles.label}>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={styles.input}
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <label style={styles.label}>Client</label>
            <input
              name="client"
              value={form.client}
              onChange={handleChange}
              placeholder="Enter Client Name"
              style={styles.input}
            />

            <label style={styles.label}>Manager</label>
            <input
              name="manager"
              value={form.manager}
              onChange={handleChange}
              placeholder="Enter Manager Name"
              style={styles.input}
            />

            <label style={styles.label}>Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Enter Location"
              style={styles.input}
            />

            <label style={styles.label}>Value (₹)</label>
            <input
              name="value"
              type="number"
              value={form.value}
              onChange={handleChange}
              placeholder="Enter Value"
              style={styles.input}
            />

            <label style={styles.label}>Quote Step</label>
            <input
              name="quoteStep"
              value={form.quoteStep}
              onChange={handleChange}
              placeholder="Enter Quote Step"
              style={styles.input}
            />

            <button type="submit" style={styles.submitBtn}>
              {editProject ? "Update Project" : "Add Project"}
            </button>
          </form>
        </div>
      </div>

      {/* Internal Styles */}
      <style>{`
        @media (max-width: 600px) {
          .modal-container {
            width: 95% !important;
          }
        }
      `}</style>
    </>
  );
}

// ----------- Inline Styles -------------
const styles = {
  backdrop: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },
  modal: {
    backgroundColor: "#fff",
    padding: "25px 30px",
    borderRadius: "12px",
    width: "450px",
    maxHeight: "90vh",
    overflowY: "auto",
    position: "relative",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)"
  },
  closeBtn: {
    position: "absolute",
    top: "15px",
    right: "15px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "#555"
  },
  title: {
    marginBottom: "20px",
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "600",
    color: "#111827"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151"
  },
  input: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none"
  },
  submitBtn: {
    marginTop: "15px",
    padding: "10px 15px",
    backgroundColor: "#4F46E5",
    color: "#fff",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    transition: "all 0.2s ease"
  }
};
