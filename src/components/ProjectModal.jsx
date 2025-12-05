// import React, { useState } from "react";

// const ProjectModal = ({ project, onClose }) => {
//   const [activeTab, setActiveTab] = useState("Execution");

//   return (
//     <div className="modal">
//       <div className="modal-header">
//         <h3>{project.name}</h3>
//         <button onClick={onClose}>Close</button>
//       </div>

//       <div className="modal-tabs">
//         <button
//           className={activeTab === "Execution" ? "active" : ""}
//           onClick={() => setActiveTab("Execution")}
//         >
//           Execution
//         </button>
//         <button
//           className={activeTab === "Commercial" ? "active" : ""}
//           onClick={() => setActiveTab("Commercial")}
//         >
//           Commercial
//         </button>
//       </div>

//       {activeTab === "Execution" ? (
//         <div className="modal-content">
//           <label>Status: {project.status}</label>
//           <p>Client: {project.client}</p>
//           <p>Manager: {project.manager}</p>
//           <p>Location: {project.location}</p>
//           <p>Value: ₹{project.value}</p>
//         </div>
//       ) : (
//         <div className="modal-content">
//           <p>Quote Step: {project.status === "Ongoing" ? "In Progress" : "Finalized"}</p>
//           <p>Commercial Value: ₹{project.value}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProjectModal;


import React, { useState, useEffect } from "react";
import "./Navbar.css";

/**
 * Simple modal for creating a new project.
 * onCreate receives the project object.
 */

const ProjectModal = ({ open = false, onClose, onCreate }) => {
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [status, setStatus] = useState("Ongoing");

  useEffect(() => {
    if (!open) {
      // reset on close
      setName("");
      setClient("");
      setStatus("Ongoing");
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProject = {
      id: `P-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name || "Untitled Project",
      client: client || "Unknown",
      status,
      createdAt: new Date().toISOString(),
    };
    if (onCreate) onCreate(newProject);
    if (onClose) onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <h3>Create Project</h3>
        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Project name" />
          </label>
          <label>
            Client
            <input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Client name" />
          </label>
          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Ongoing</option>
              <option>Under Review</option>
              <option>Completed</option>
            </select>
          </label>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;
