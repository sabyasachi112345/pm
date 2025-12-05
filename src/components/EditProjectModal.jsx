// // src/components/EditProjectModal.jsx
// import React, { useState, useEffect } from "react";
// import "./EditProjectModal.css";   // <-- NEW SEPARATE CSS

// export default function EditProjectModal({ open, onClose, project, onSave }) {
//   const [form, setForm] = useState(project);

//   useEffect(() => {
//     setForm(project);
//   }, [project]);

//   if (!open) return null;

//   const setField = (key, value) => {
//     setForm({ ...form, [key]: value });
//   };

//   const handleUpdate = () => {
//     onSave(form);
//     onClose();
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-box animate-modal">
//         <h2 className="modal-title">Edit Project</h2>

//         <div className="modal-grid">
//           <div className="input-group">
//             <label>Project Name</label>
//             <input
//               value={form.projectName}
//               onChange={(e) => setField("projectName", e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Status</label>
//             <input
//               value={form.status}
//               onChange={(e) => setField("status", e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Client</label>
//             <input
//               value={form.client}
//               onChange={(e) => setField("client", e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Manager</label>
//             <input
//               value={form.manager}
//               onChange={(e) => setField("manager", e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Location</label>
//             <input
//               value={form.location}
//               onChange={(e) => setField("location", e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Value</label>
//             <input
//               value={form.value}
//               onChange={(e) => setField("value", e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Quote Step</label>
//             <input
//               value={form.quoteStep}
//               onChange={(e) => setField("quoteStep", e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="modal-actions">
//           <button className="btn-save" onClick={handleUpdate}>
//             Update
//           </button>
//           <button className="btn-cancel" onClick={onClose}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }





// src/components/EditProjectModal.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./EditProjectModal.css";

export default function EditProjectModal({ open, onClose, project, onSaved }) {
  const [form, setForm] = useState({});

  useEffect(() => {
    setForm(project || {});
  }, [project]);

  if (!open) return null;

  const setField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/projects/${form.id}`,
        form
      );
      onSaved && onSaved(res.data);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box animate-modal">
        <h2>Edit Project</h2>

        <label>Project Name</label>
        <input
          value={form.projectName || ""}
          onChange={(e) => setField("projectName", e.target.value)}
        />

        <label>Status</label>
        <select
          value={form.status || "Ongoing"}
          onChange={(e) => setField("status", e.target.value)}
        >
          <option>Ongoing</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <label>Client</label>
        <input
          value={form.client || ""}
          onChange={(e) => setField("client", e.target.value)}
        />

        <label>Manager</label>
        <input
          value={form.manager || ""}
          onChange={(e) => setField("manager", e.target.value)}
        />

        <label>Location</label>
        <input
          value={form.location || ""}
          onChange={(e) => setField("location", e.target.value)}
        />

        <label>Value</label>
        <input
          type="number"
          value={form.value || ""}
          onChange={(e) => setField("value", e.target.value)}
        />

        <label>Quote Step</label>
        <input
          value={form.quoteStep || ""}
          onChange={(e) => setField("quoteStep", e.target.value)}
        />

        <div className="modal-actions">
          <button className="btn-save" onClick={handleUpdate}>
            Save
          </button>
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
