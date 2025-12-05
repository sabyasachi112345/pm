// // // src/components/AddProjectModal.jsx
// // import React, { useState } from "react";
// // import { XCircle } from "lucide-react";
// // import "./AddProjectModal.css";

// // export default function AddProjectModal({ open, onClose, onAdd }) {
// //   const [form, setForm] = useState({
// //     projectName: "",
// //     status: "Ongoing",
// //     client: "",
// //     manager: "",
// //     location: "",
// //     value: "",
// //     quoteStep: "",
// //   });

// //   if (!open) return null;

// //   const statusOptions = ["Ongoing", "In Progress", "Completed"];

// //   const handleChange = (field, value) => {
// //     setForm({ ...form, [field]: value });
// //   };

// //   const handleSave = () => {
// //     // Basic validation
// //     if (!form.projectName) {
// //       alert("Project Name is required!");
// //       return;
// //     }

// //     onAdd({
// //       id: Date.now(),
// //       ...form,
// //     });
// //     onClose();
// //     setForm({
// //       projectName: "",
// //       status: "Ongoing",
// //       client: "",
// //       manager: "",
// //       location: "",
// //       value: "",
// //       quoteStep: "",
// //     });
// //   };

// //   return (
// //     <div className="modal-overlay">
// //       <div className="modal-box">
// //         {/* HEADER */}
// //         <div className="modal-header">
// //           <h2>Add Project</h2>
// //           <button className="close-btn" onClick={onClose}>
// //             <XCircle size={26} />
// //           </button>
// //         </div>

// //         {/* FORM BODY */}
// //         <div className="modal-body">
// //           <div className="form-row">
// //             <label>Project Name</label>
// //             <input
// //               value={form.projectName}
// //               onChange={(e) => handleChange("projectName", e.target.value)}
// //               placeholder="Enter Project Name"
// //             />
// //           </div>

// //           <div className="form-row">
// //             <label>Status</label>
// //             <select
// //               value={form.status}
// //               onChange={(e) => handleChange("status", e.target.value)}
// //             >
// //               {statusOptions.map((s) => (
// //                 <option key={s} value={s}>
// //                   {s}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           <div className="form-row">
// //             <label>Client</label>
// //             <input
// //               value={form.client}
// //               onChange={(e) => handleChange("client", e.target.value)}
// //               placeholder="Enter Client Name"
// //             />
// //           </div>

// //           <div className="form-row">
// //             <label>Manager</label>
// //             <input
// //               value={form.manager}
// //               onChange={(e) => handleChange("manager", e.target.value)}
// //               placeholder="Enter Manager Name"
// //             />
// //           </div>

// //           <div className="form-row">
// //             <label>Location</label>
// //             <input
// //               value={form.location}
// //               onChange={(e) => handleChange("location", e.target.value)}
// //               placeholder="Enter Location"
// //             />
// //           </div>

// //           <div className="form-row">
// //             <label>Value (₹)</label>
// //             <input
// //               type="number"
// //               value={form.value}
// //               onChange={(e) => handleChange("value", e.target.value)}
// //               placeholder="Enter Value"
// //             />
// //           </div>

// //           <div className="form-row">
// //             <label>Quote Step</label>
// //             <input
// //               value={form.quoteStep}
// //               onChange={(e) => handleChange("quoteStep", e.target.value)}
// //               placeholder="Enter Quote Step"
// //             />
// //           </div>
// //         </div>

// //         {/* ACTIONS */}
// //         <div className="modal-actions">
// //           <button className="btn-save" onClick={handleSave}>
// //             Save
// //           </button>
// //           <button className="btn-cancel" onClick={onClose}>
// //             Cancel
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }













// // src/components/AddProjectModal.jsx
// import React, { useState } from "react";
// import { XCircle } from "lucide-react";
// import axios from "axios";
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

//   const handleChange = (field, value) => {
//     setForm({ ...form, [field]: value });
//   };

//   const handleSave = async () => {
//     if (!form.projectName.trim()) {
//       alert("Project Name is required!");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:5000/api/projects", form);

//       // Return the saved MySQL row back to ProjectsPage
//       onAdd(res.data);

//       // Clear form + close modal
//       setForm({
//         projectName: "",
//         status: "Ongoing",
//         client: "",
//         manager: "",
//         location: "",
//         value: "",
//         quoteStep: "",
//       });

//       onClose();
//       alert("✅ Project Added Successfully");

//     } catch (err) {
//       console.error("❌ Error saving project:", err);
//       alert("❌ Failed to save project");
//     }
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
//             <option>Ongoing</option>
//             <option>In Progress</option>
//             <option>Completed</option>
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
//             type="number"
//             value={form.value}
//             onChange={(e) => handleChange("value", e.target.value)}
//             placeholder="Enter Project Value"
//           />

//           <label>Quote Step</label>
//           <input
//             value={form.quoteStep}
//             onChange={(e) => handleChange("quoteStep", e.target.value)}
//             placeholder="Enter Quote Step"
//           />
//         </div>

//         {/* ACTION BUTTONS */}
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





import React, { useState } from "react";
import axios from "axios";
import "./EditProjectModal.css";

export default function AddProjectModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    projectName: "",
    status: "Ongoing",
    client: "",
    manager: "",
    location: "",
    value: "",
    quoteStep: "",
  });

  const setField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const handleAdd = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/projects", form);
      onAdd(res.data);
      onClose();
      setForm({ projectName: "", status: "Ongoing", client: "", manager: "", location: "", value: "", quoteStep: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to add project");
    }
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box animate-modal">
        <h2>Add Project</h2>
        <label>Project Name</label>
        <input value={form.projectName} onChange={(e) => setField("projectName", e.target.value)} />
        <label>Status</label>
        <select value={form.status} onChange={(e) => setField("status", e.target.value)}>
          <option>Ongoing</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <label>Client</label>
        <input value={form.client} onChange={(e) => setField("client", e.target.value)} />
        <label>Manager</label>
        <input value={form.manager} onChange={(e) => setField("manager", e.target.value)} />
        <label>Location</label>
        <input value={form.location} onChange={(e) => setField("location", e.target.value)} />
        <label>Value</label>
        <input type="number" value={form.value} onChange={(e) => setField("value", e.target.value)} />
        <label>Quote Step</label>
        <input value={form.quoteStep} onChange={(e) => setField("quoteStep", e.target.value)} />

        <div className="modal-actions">
          <button className="btn-save" onClick={handleAdd}>Add</button>
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
