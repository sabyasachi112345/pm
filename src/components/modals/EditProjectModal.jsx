// import React, { useState, useEffect } from "react";
// import "./EditProjectModal.css";

// export default function EditProjectModal({ open, onClose, project, onSaved }) {
//   const [form, setForm] = useState(project || {});

//   useEffect(() => setForm(project || {}), [project]);

//   if (!open) return null;

//   const setField = (k, v) => setForm(s => ({ ...s, [k]: v }));

//   const handleUpdate = async () => {
//     try {
//       const res = await fetch(`http://localhost:5000/api/projects/${form.id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       if (!res.ok) throw new Error("Update failed");
//       const data = await res.json();
//       onSaved && onSaved(data);
//       onClose();
//     } catch (err) {
//       console.error(err);
//       alert("Update failed");
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-box animate-modal">
//         <h2>Edit Project</h2>

//         <label>Project Name</label>
//         <input value={form.projectName || ""} onChange={e => setField("projectName", e.target.value)} />

//         <label>Status</label>
//         <select value={form.status || "Ongoing"} onChange={e => setField("status", e.target.value)}>
//           <option>Ongoing</option>
//           <option>In Progress</option>
//           <option>Completed</option>
//         </select>

//         <label>Client</label>
//         <input value={form.client || ""} onChange={e => setField("client", e.target.value)} />

//         <label>Manager</label>
//         <input value={form.manager || ""} onChange={e => setField("manager", e.target.value)} />

//         <label>Location</label>
//         <input value={form.location || ""} onChange={e => setField("location", e.target.value)} />

//         <label>Value</label>
//         <input type="number" value={form.value || ""} onChange={e => setField("value", e.target.value)} />

//         <label>Quote Step</label>
//         <input value={form.quoteStep || ""} onChange={e => setField("quoteStep", e.target.value)} />

//         <div className="modal-actions">
//           <button className="btn-save" onClick={handleUpdate}>Save</button>
//           <button className="btn-cancel" onClick={onClose}>Cancel</button>
//         </div>
//       </div>
//     </div>
//   );
// }






import React, { useState, useEffect } from "react";
import "./EditProjectModal.css";

export default function EditProjectModal({ open, onClose, project, onSaved }) {
  const [form, setForm] = useState(project || {});

  useEffect(() => setForm(project || {}), [project]);

  const setField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/projects/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      onSaved && onSaved(data);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box animate-modal">
        <h2>Edit Project</h2>
        <label>Project Name</label>
        <input value={form.projectName || ""} onChange={(e) => setField("projectName", e.target.value)} />
        <label>Status</label>
        <select value={form.status || "Ongoing"} onChange={(e) => setField("status", e.target.value)}>
          <option>Ongoing</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <label>Client</label>
        <input value={form.client || ""} onChange={(e) => setField("client", e.target.value)} />
        <label>Manager</label>
        <input value={form.manager || ""} onChange={(e) => setField("manager", e.target.value)} />
        <label>Location</label>
        <input value={form.location || ""} onChange={(e) => setField("location", e.target.value)} />
        <label>Value</label>
        <input type="number" value={form.value || ""} onChange={(e) => setField("value", e.target.value)} />
        <label>Quote Step</label>
        <input value={form.quoteStep || ""} onChange={(e) => setField("quoteStep", e.target.value)} />

        <div className="modal-actions">
          <button className="btn-save" onClick={handleUpdate}>Save</button>
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
