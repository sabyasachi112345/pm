// // src/pages/ProjectsPage.jsx
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import jsPDF from "jspdf";
// import {
//   PlusCircle,
//   FileEdit,
//   Trash2,
//   FileText,
//   FolderOpenDot,
// } from "lucide-react";

// import AddProjectModal from "../components/AddProjectModal";
// import EditProjectModal from "../components/EditProjectModal";

// export default function ProjectsPage() {
//   const [projects, setProjects] = useState([]);
//   const [openAdd, setOpenAdd] = useState(false);
//   const [editProject, setEditProject] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("projects") || "[]");
//     setProjects(stored);
//   }, []);

//   const saveToLocal = (list) => {
//     localStorage.setItem("projects", JSON.stringify(list));
//     setProjects(list);
//   };

//   const handleAdd = (p) => {
//     const updated = [...projects, p];
//     saveToLocal(updated);
//   };

//   const handleUpdate = (updatedProject) => {
//     const updated = projects.map((p) =>
//       p.id === updatedProject.id ? updatedProject : p
//     );
//     saveToLocal(updated);
//   };

//   const handleDelete = (id) => {
//     if (!window.confirm("Delete this project?")) return;
//     const updated = projects.filter((p) => p.id !== id);
//     saveToLocal(updated);
//   };

//   const generatePDF = (p) => {
//     const doc = new jsPDF();
//     doc.setFontSize(16);
//     doc.text(`Project Details`, 10, 15);

//     doc.setFontSize(12);
//     doc.text(`Name: ${p.projectName}`, 10, 30);
//     doc.text(`Status: ${p.status}`, 10, 40);
//     doc.text(`Client: ${p.client}`, 10, 50);
//     doc.text(`Manager: ${p.manager}`, 10, 60);
//     doc.text(`Location: ${p.location}`, 10, 70);
//     doc.text(`Value: ₹${p.value}`, 10, 80);

//     doc.save(`${p.projectName}.pdf`);
//   };

//   return (
//     <div style={{ padding: 25 }}>
//       {/* -------------------- HEADER -------------------- */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: 25,
//         }}
//       >
//         <h1 style={{ fontSize: "28px", fontWeight: "700" }}>📁 Projects List</h1>

//         <button
//           onClick={() => setOpenAdd(true)}
//           style={{
//             background: "#4F46E5",
//             color: "#fff",
//             padding: "10px 18px",
//             borderRadius: "8px",
//             fontSize: "15px",
//             display: "flex",
//             alignItems: "center",
//             gap: "8px",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           <PlusCircle size={20} /> Add Project
//         </button>
//       </div>

//       {/* -------------------- MODALS -------------------- */}
//       <AddProjectModal
//         open={openAdd}
//         onClose={() => setOpenAdd(false)}
//         onAdd={handleAdd}
//       />

//       {editProject && (
//         <EditProjectModal
//           open={!!editProject}
//           onClose={() => setEditProject(null)}
//           project={editProject}
//           onSave={handleUpdate}
//         />
//       )}

//       {/* -------------------- TABLE -------------------- */}
//       <div
//         style={{
//           width: "100%",
//           overflowX: "auto",
//           background: "#fff",
//           padding: "15px",
//           borderRadius: "12px",
//           boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
//         }}
//       >
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr
//               style={{
//                 background: "#F3F4F6",
//                 textAlign: "left",
//                 borderBottom: "2px solid #ddd",
//               }}
//             >
//               <th style={thStyle}>Project Name</th>
//               <th style={thStyle}>Status</th>
//               <th style={thStyle}>Client</th>
//               <th style={thStyle}>Manager</th>
//               <th style={thStyle}>Location</th>
//               <th style={thStyle}>Value</th>
//               <th style={thStyle}>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {projects.map((p) => (
//               <tr
//                 key={p.id}
//                 style={{
//                   borderBottom: "1px solid #e5e7eb",
//                 }}
//               >
//                 <td style={tdStyle}>{p.projectName}</td>
//                 <td style={tdStyle}>{p.status}</td>
//                 <td style={tdStyle}>{p.client}</td>
//                 <td style={tdStyle}>{p.manager}</td>
//                 <td style={tdStyle}>{p.location}</td>
//                 <td style={tdStyle}>₹{p.value}</td>

//                 <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>
//                   {/* OPEN */}
//                   <button
//                     onClick={() => navigate(`/beneficiation/${p.id}`)}
//                     style={actionBtn("#2563EB")}
//                   >
//                     <FolderOpenDot size={17} />
//                   </button>

//                   {/* EDIT */}
//                   <button
//                     onClick={() => setEditProject(p)}
//                     style={actionBtn("#16A34A")}
//                   >
//                     <FileEdit size={17} />
//                   </button>

//                   {/* DELETE */}
//                   <button
//                     onClick={() => handleDelete(p.id)}
//                     style={actionBtn("#DC2626")}
//                   >
//                     <Trash2 size={17} />
//                   </button>

//                   {/* PDF */}
//                   <button
//                     onClick={() => generatePDF(p)}
//                     style={actionBtn("#6D28D9")}
//                   >
//                     <FileText size={17} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {projects.length === 0 && (
//           <p style={{ padding: 25, textAlign: "center", color: "#888" }}>
//             No projects found. Click <b>Add Project</b> to create one.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ------------------------------------------ */
// /* ------------ TABLE STYLES ---------------- */
// /* ------------------------------------------ */
// const thStyle = {
//   padding: "12px",
//   fontSize: "14px",
//   fontWeight: "600",
//   color: "#374151",
// };

// const tdStyle = {
//   padding: "12px",
//   fontSize: "14px",
//   color: "#111827",
// };

// const actionBtn = (color) => ({
//   background: color,
//   border: "none",
//   padding: "6px 9px",
//   marginRight: "6px",
//   borderRadius: "6px",
//   cursor: "pointer",
//   display: "inline-flex",
//   alignItems: "center",
//   justifyContent: "center",
//   color: "#fff",
// });


// src/pages/ProjectsPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import axios from "axios";
import {
  PlusCircle,
  FileEdit,
  Trash2,
  FileText,
  FolderOpenDot,
  Search,
} from "lucide-react";

import AddProjectModal from "../components/AddProjectModal";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // ------------------ FETCH PROJECTS ------------------
  const fetchProjects = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/projects");
      setProjects(data);
      setFiltered(data);
    } catch (err) {
      console.error("Fetch Projects Error:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ------------------ SAVE / UPDATE ------------------
  const handleSaved = (project) => {
    if (editProject) {
      const updated = projects.map((p) => (p.id === project.id ? project : p));
      setProjects(updated);
      setFiltered(updated);
    } else {
      const updated = [project, ...projects];
      setProjects(updated);
      setFiltered(updated);
    }
    setEditProject(null);
  };

  // ------------------ DELETE ------------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/projects/${id}`);
      const updated = projects.filter((p) => p.id !== id);
      setProjects(updated);
      setFiltered(updated);
    } catch (err) {
      console.error("Delete Project Error:", err);
    }
  };

  // ------------------ PDF EXPORT ------------------
  const generatePDF = (p) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`Project Details`, 10, 15);

    doc.setFontSize(12);
    doc.text(`Name: ${p.projectName}`, 10, 30);
    doc.text(`Status: ${p.status}`, 10, 40);
    doc.text(`Client: ${p.client}`, 10, 50);
    doc.text(`Manager: ${p.manager}`, 10, 60);
    doc.text(`Location: ${p.location}`, 10, 70);
    doc.text(`Value: ₹${p.value}`, 10, 80);

    doc.save(`${p.projectName}.pdf`);
  };

  // ------------------ SEARCH FILTER ------------------
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filteredProjects = projects.filter(
      (p) =>
        p.projectName.toLowerCase().includes(value) ||
        (p.client && p.client.toLowerCase().includes(value)) ||
        (p.manager && p.manager.toLowerCase().includes(value)) ||
        (p.status && p.status.toLowerCase().includes(value))
    );
    setFiltered(filteredProjects);
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>📁 Projects List</h1>

        <div style={styles.actions}>
          <div style={styles.searchBox}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={handleSearch}
            />
          </div>

          <button style={styles.addBtn} onClick={() => setOpenAdd(true)}>
            <PlusCircle size={20} /> Add Project
          </button>
        </div>
      </div>

      {/* MODAL */}
      <AddProjectModal
        open={openAdd || !!editProject}
        onClose={() => {
          setOpenAdd(false);
          setEditProject(null);
        }}
        onSaved={handleSaved}
        editProject={editProject}
      />

      {/* PROJECTS TABLE */}
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeadRow}>
              <th style={styles.th}>Project Name</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Client</th>
              <th style={styles.th}>Manager</th>
              <th style={styles.th}>Location</th>
              <th style={styles.th}>Value</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} style={styles.tableRow}>
                <td style={styles.td}>{p.projectName}</td>
                <td style={{ ...styles.td, color: statusColor(p.status) }}>{p.status}</td>
                <td style={styles.td}>{p.client}</td>
                <td style={styles.td}>{p.manager}</td>
                <td style={styles.td}>{p.location}</td>
                <td style={styles.td}>₹{p.value}</td>
                <td style={styles.actionsTd}>
                  <button
                    style={styles.actionBtn("#2563EB")}
                    title="Open Project"
                    onClick={() => navigate(`/beneficiation/${p.id}`)}
                  >
                    <FolderOpenDot size={17} />
                  </button>

                  <button
                    style={styles.actionBtn("#16A34A")}
                    title="Edit Project"
                    onClick={() => setEditProject(p)}
                  >
                    <FileEdit size={17} />
                  </button>

                  <button
                    style={styles.actionBtn("#DC2626")}
                    title="Delete Project"
                    onClick={() => handleDelete(p.id)}
                  >
                    <Trash2 size={17} />
                  </button>

                  <button
                    style={styles.actionBtn("#6D28D9")}
                    title="Export PDF"
                    onClick={() => generatePDF(p)}
                  >
                    <FileText size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p style={styles.noData}>
            No projects found. Click <b>Add Project</b> to create one.
          </p>
        )}
      </div>
    </div>
  );
}

// -------------------- STYLES --------------------
const styles = {
  container: { padding: 25, fontFamily: "Arial, sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 25, flexWrap: "wrap", gap: "10px" },
  title: { fontSize: "28px", fontWeight: "700" },
  actions: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" },
  searchBox: { display: "flex", alignItems: "center", gap: "5px", padding: "5px 10px", border: "1px solid #ccc", borderRadius: "8px" },
  addBtn: { background: "#4F46E5", color: "#fff", padding: "10px 18px", borderRadius: "8px", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px", border: "none", cursor: "pointer" },
  tableContainer: { width: "100%", overflowX: "auto", background: "#fff", padding: "15px", borderRadius: "12px", boxShadow: "0 3px 10px rgba(0,0,0,0.1)" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHeadRow: { background: "#F3F4F6", textAlign: "left", borderBottom: "2px solid #ddd" },
  th: { padding: "12px", fontSize: "14px", fontWeight: "600", color: "#374151" },
  tableRow: { borderBottom: "1px solid #e5e7eb", transition: "background 0.2s", cursor: "default" },
  td: { padding: "12px", fontSize: "14px", color: "#111827" },
  actionsTd: { display: "flex", gap: "6px", whiteSpace: "nowrap" },
  actionBtn: (color) => ({ background: color, border: "none", padding: "6px 9px", borderRadius: "6px", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", transition: "0.2s", fontSize: "14px" }),
  noData: { padding: 25, textAlign: "center", color: "#888" },
};

// -------------------- STATUS COLOR --------------------
const statusColor = (status) => {
  switch (status) {
    case "Ongoing": return "#2563EB";
    case "In Progress": return "#F59E0B";
    case "Completed": return "#16A34A";
    default: return "#374151";
  }
};
