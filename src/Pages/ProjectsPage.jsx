// // // src/pages/ProjectsPage.jsx
// // import React, { useEffect, useState } from "react";
// // import AddProjectModal from "../components/AddProjectModal";
// // import EditProjectModal from "../components/EditProjectModal";

// // export default function ProjectsPage() {
// //   const [projects, setProjects] = useState([]);
// //   const [openAdd, setOpenAdd] = useState(false);
// //   const [editProject, setEditProject] = useState(null);

// //   useEffect(() => {
// //     const stored = JSON.parse(localStorage.getItem("projects") || "[]");
// //     setProjects(stored);
// //   }, []);

// //   const saveToLocal = (list) => {
// //     localStorage.setItem("projects", JSON.stringify(list));
// //     setProjects(list);
// //   };

// //   const handleAdd = (p) => {
// //     const updated = [...projects, p];
// //     saveToLocal(updated);
// //   };

// //   const handleUpdate = (updatedProject) => {
// //     const updated = projects.map((p) =>
// //       p.id === updatedProject.id ? updatedProject : p
// //     );
// //     saveToLocal(updated);
// //   };

// //   const handleDelete = (id) => {
// //     if (!window.confirm("Delete this project?")) return;
// //     const updated = projects.filter((p) => p.id !== id);
// //     saveToLocal(updated);
// //   };

// //   return (
// //     <div style={{ padding: 20 }}>
// //       <h1>Projects</h1>

// //       <button onClick={() => setOpenAdd(true)}>+ Add Project</button>

// //       <AddProjectModal open={openAdd} onClose={() => setOpenAdd(false)} onAdd={handleAdd} />

// //       {editProject && (
// //         <EditProjectModal
// //           open={!!editProject}
// //           onClose={() => setEditProject(null)}
// //           project={editProject}
// //           onSave={handleUpdate}
// //         />
// //       )}

// //       <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 12 }}>
// //         {projects.map((p) => (
// //           <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
// //             <h3>{p.projectName}</h3>
// //             <div>Status: {p.status}</div>
// //             <div>Client: {p.client}</div>
// //             <div>Manager: {p.manager}</div>
// //             <div>Location: {p.location}</div>
// //             <div>Value: ₹{p.value}</div>

// //             <button onClick={() => setEditProject(p)}>Edit</button>
// //             <button onClick={() => handleDelete(p.id)} style={{ marginLeft: 8 }}>Delete</button>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }






// // src/pages/ProjectsPage.jsx
// import React, { useEffect, useState } from "react";
// import AddProjectModal from "../components/AddProjectModal";
// import EditProjectModal from "../components/EditProjectModal";
// import { useNavigate } from "react-router-dom";
// import jsPDF from "jspdf";

// export default function ProjectsPage() {
//   const [projects, setProjects] = useState([]);
//   const [openAdd, setOpenAdd] = useState(false);
//   const [editProject, setEditProject] = useState(null);
//   const navigate = useNavigate();

//   const loadProjects = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/projects");
//       const data = await res.json();
//       setProjects(data);
//     } catch (err) {
//       console.error(err);
//       setProjects([]);
//     }
//   };

//   useEffect(() => { loadProjects(); }, []);

//   const handleAdded = (p) => { // p is the inserted row returned by backend
//     setProjects(prev => [p, ...prev]);
//   };

//   const handleSaved = (updated) => {
//     setProjects(prev => prev.map(x => x.id === updated.id ? updated : x));
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this project?")) return;
//     try {
//       await fetch(`http://localhost:5000/api/projects/${id}`, { method: "DELETE" });
//       setProjects(prev => prev.filter(p => p.id !== id));
//     } catch (err) {
//       console.error(err);
//       alert("Delete failed");
//     }
//   };

//   const generatePDF = (p) => {
//     const doc = new jsPDF();
//     doc.setFontSize(14);
//     doc.text(`Project: ${p.projectName}`, 10, 20);
//     doc.setFontSize(11);
//     doc.text(`Status: ${p.status}`, 10, 30);
//     doc.text(`Client: ${p.client}`, 10, 36);
//     doc.text(`Manager: ${p.manager}`, 10, 42);
//     doc.text(`Location: ${p.location}`, 10, 48);
//     doc.text(`Value: ${p.value}`, 10, 54);
//     doc.save(`${p.projectName}.pdf`);
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Projects</h1>
//       <button onClick={() => setOpenAdd(true)}>+ Add Project</button>

//       <AddProjectModal open={openAdd} onClose={() => setOpenAdd(false)} onAdded={handleAdded} />

//       {editProject && (
//         <EditProjectModal open={!!editProject} onClose={() => setEditProject(null)} project={editProject} onSaved={handleSaved} />
//       )}

//       <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
//         {projects.map(p => (
//           <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
//             <h3>{p.projectName}</h3>
//             <div>Status: {p.status}</div>
//             <div>Client: {p.client}</div>
//             <div>Manager: {p.manager}</div>
//             <div>Location: {p.location}</div>
//             <div>Value: ₹{p.value}</div>

//             <div style={{ marginTop: 8 }}>
//               <button onClick={() => navigate(`/beneficiation/${p.id}`)}>Open</button>
//               <button onClick={() => setEditProject(p)} style={{ marginLeft: 8 }}>Edit</button>
//               <button onClick={() => handleDelete(p.id)} style={{ marginLeft: 8 }}>Delete</button>
//               <button onClick={() => generatePDF(p)} style={{ marginLeft: 8 }}>PDF</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



// src/pages/ProjectsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import {
  PlusCircle,
  FileEdit,
  Trash2,
  FileText,
  FolderOpenDot,
} from "lucide-react";

import AddProjectModal from "../components/AddProjectModal";
import EditProjectModal from "../components/EditProjectModal";
import { useNavigate } from "react-router-dom";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const navigate = useNavigate();

  // ---------------- Fetch Projects ----------------
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/projects");
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ---------------- Add Project ----------------
  const handleAdd = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  // ---------------- Update Project ----------------
  const handleUpdate = (updatedProject) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  // ---------------- Delete Project ----------------
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed!");
    }
  };

  // ---------------- PDF Generation ----------------
  const generatePDF = (p) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Project Details", 10, 15);

    doc.setFontSize(12);
    doc.text(`Name: ${p.projectName}`, 10, 30);
    doc.text(`Status: ${p.status}`, 10, 40);
    doc.text(`Client: ${p.client}`, 10, 50);
    doc.text(`Manager: ${p.manager}`, 10, 60);
    doc.text(`Location: ${p.location}`, 10, 70);
    doc.text(`Value: ₹${p.value}`, 10, 80);

    doc.save(`${p.projectName}.pdf`);
  };

  return (
    <div style={{ padding: 20 }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>📁 Projects List</h1>

        <button
          onClick={() => setOpenAdd(true)}
          style={{
            background: "#4F46E5",
            color: "white",
            padding: "10px 18px",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          <PlusCircle size={20} /> Add Project
        </button>
      </div>

      {/* Add Modal */}
      <AddProjectModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onAdd={handleAdd}
      />

      {/* Edit Modal */}
      {editProject && (
        <EditProjectModal
          open={!!editProject}
          project={editProject}
          onSaved={handleUpdate}
          onClose={() => setEditProject(null)}
        />
      )}

      {/* Projects Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr style={{ background: "#F3F4F6", textAlign: "left" }}>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Client</th>
            <th style={thStyle}>Manager</th>
            <th style={thStyle}>Location</th>
            <th style={thStyle}>Value</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((p) => (
            <tr key={p.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={tdStyle}>{p.projectName}</td>
              <td style={tdStyle}>{p.status}</td>
              <td style={tdStyle}>{p.client}</td>
              <td style={tdStyle}>{p.manager}</td>
              <td style={tdStyle}>{p.location}</td>
              <td style={tdStyle}>₹{p.value}</td>

              <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>
                <button
                  style={actionBtn("#2563EB")}
                  onClick={() => navigate(`/beneficiation/${p.id}`)}
                >
                  <FolderOpenDot size={17} />
                </button>

                <button
                  style={actionBtn("#16A34A")}
                  onClick={() => setEditProject(p)}
                >
                  <FileEdit size={17} />
                </button>

                <button
                  style={actionBtn("#DC2626")}
                  onClick={() => handleDelete(p.id)}
                >
                  <Trash2 size={17} />
                </button>

                <button
                  style={actionBtn("#6D28D9")}
                  onClick={() => generatePDF(p)}
                >
                  <FileText size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {projects.length === 0 && (
        <p style={{ textAlign: "center", padding: 20, color: "#888" }}>
          No projects found. Click <b>Add Project</b> to create one.
        </p>
      )}
    </div>
  );
}

const thStyle = {
  padding: "12px",
  fontSize: "14px",
  fontWeight: 600,
  color: "#374151",
};

const tdStyle = {
  padding: "12px",
  fontSize: "14px",
  color: "#111827",
};

const actionBtn = (bg) => ({
  background: bg,
  border: "none",
  padding: "6px 9px",
  marginRight: "6px",
  borderRadius: "6px",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
});
