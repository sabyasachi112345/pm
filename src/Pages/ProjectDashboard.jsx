// // // // // // import React, { useState } from "react";
// // // // // // import Navbar from "../components/Navbar";
// // // // // // import ProjectList from "../components/ProjectList";
// // // // // // import ProjectModal from "../components/ProjectModal";
// // // // // // import { projectsData } from "../components/data/projectsData";
// // // // // // import BeneficiationSection from "../Pages/BeneficiationPage";
// // // // // // import "../styles/dashboard.css";

// // // // // // const ProjectDashboard = () => {
// // // // // //   const [projects] = useState(
// // // // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // // // //   );
// // // // // //   const [selectedProject, setSelectedProject] = useState(null);
// // // // // //   const [activeFilters, setActiveFilters] = useState(["All"]);

// // // // // //   const showColumn = (status) =>
// // // // // //     activeFilters.includes("All") || activeFilters.includes(status);

// // // // // //   const handleDownloadPDF = (pdfUrl, projectName) => {
// // // // // //     if (!pdfUrl) {
// // // // // //       console.log(`No PDF available for ${projectName}`);
// // // // // //       return;
// // // // // //     }

// // // // // //     const link = document.createElement("a");
// // // // // //     link.href = pdfUrl;
// // // // // //     link.download = `${projectName}.pdf`;
// // // // // //     document.body.appendChild(link);
// // // // // //     link.click();
// // // // // //     document.body.removeChild(link);
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="page-root">
// // // // // //       <Navbar
// // // // // //         onAdd={() => alert("Add Project Clicked")}
// // // // // //         onExport={() => alert("Export Clicked")}
// // // // // //         onRefresh={() => window.location.reload()}
// // // // // //         onSearch={(val) => console.log("Searching:", val)}
// // // // // //         onFilterChange={setActiveFilters}
// // // // // //       />

// // // // // //       <div className="dashboard">
// // // // // //         <div className="left-column">
// // // // // //           {showColumn("Under Review") && (
// // // // // //             <ProjectList
// // // // // //               title="Under Review"
// // // // // //               projects={projects.underReview}
// // // // // //               onOpen={setSelectedProject}
// // // // // //               onDownloadPDF={handleDownloadPDF}
// // // // // //             />
// // // // // //           )}
// // // // // //           {showColumn("Ongoing") && (
// // // // // //             <ProjectList
// // // // // //               title="Ongoing"
// // // // // //               projects={projects.ongoing}
// // // // // //               onOpen={setSelectedProject}
// // // // // //               onDownloadPDF={handleDownloadPDF}
// // // // // //             />
// // // // // //           )}
// // // // // //           {showColumn("Completed") && (
// // // // // //             <ProjectList
// // // // // //               title="Completed"
// // // // // //               projects={projects.completed}
// // // // // //               onOpen={setSelectedProject}
// // // // // //               onDownloadPDF={handleDownloadPDF}
// // // // // //             />
// // // // // //           )}
// // // // // //         </div>

// // // // // //         <div className="right-column-placeholder">
// // // // // //           {!selectedProject ? (
// // // // // //             <div className="empty-placeholder">
// // // // // //               <p>Select a project from the left to view its details.</p>
// // // // // //             </div>
// // // // // //           ) : (
// // // // // //             <div className="selected-project-panel">
// // // // // //               <div className="selected-header">
// // // // // //                 <h3>{selectedProject.name}</h3>
// // // // // //                 <div className="meta">
// // // // // //                   <span>Status: {selectedProject.status}</span>
// // // // // //                   <span>Client: {selectedProject.client}</span>
// // // // // //                   <span>Location: {selectedProject.location}</span>
// // // // // //                 </div>
// // // // // //               </div>

// // // // // //               <BeneficiationSection project={selectedProject} />
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default ProjectDashboard;



// // // // // import React, { useState } from "react";
// // // // // import { useNavigate } from "react-router-dom";
// // // // // import Navbar from "../components/Navbar";
// // // // // import ProjectList from "../components/ProjectList";
// // // // // import ProjectModal from "../components/ProjectModal";
// // // // // import { projectsData } from "../components/data/projectsData";
// // // // // import "../styles/dashboard.css";

// // // // // const ProjectDashboard = () => {
// // // // //   const [projects] = useState(
// // // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // // //   );
// // // // //   const [activeFilters, setActiveFilters] = useState(["All"]);
// // // // //   const navigate = useNavigate();

// // // // //   const showColumn = (status) =>
// // // // //     activeFilters.includes("All") || activeFilters.includes(status);

// // // // //   const handleDownloadPDF = (pdfUrl, projectName) => {
// // // // //     if (!pdfUrl) {
// // // // //       console.log(`No PDF available for ${projectName}`);
// // // // //       return;
// // // // //     }
// // // // //     const link = document.createElement("a");
// // // // //     link.href = pdfUrl;
// // // // //     link.download = `${projectName}.pdf`;
// // // // //     document.body.appendChild(link);
// // // // //     link.click();
// // // // //     document.body.removeChild(link);
// // // // //   };

// // // // //   const handleOpenProject = (project) => {
// // // // //     navigate(`/beneficiation/${project.id}`);
// // // // //   };

// // // // //   return (
// // // // //     <div className="page-root">
// // // // //       <Navbar
// // // // //         onAdd={() => alert("Add Project Clicked")}
// // // // //         onExport={() => alert("Export Clicked")}
// // // // //         onRefresh={() => window.location.reload()}
// // // // //         onSearch={(val) => console.log("Searching:", val)}
// // // // //         onFilterChange={setActiveFilters}
// // // // //       />

// // // // //       <div className="dashboard">
// // // // //         <div className="left-column">
// // // // //           {showColumn("Under Review") && (
// // // // //             <ProjectList
// // // // //               title="Under Review"
// // // // //               projects={projects.underReview}
// // // // //               onOpen={handleOpenProject}
// // // // //               onDownloadPDF={handleDownloadPDF}
// // // // //             />
// // // // //           )}
// // // // //           {showColumn("Ongoing") && (
// // // // //             <ProjectList
// // // // //               title="Ongoing"
// // // // //               projects={projects.ongoing}
// // // // //               onOpen={handleOpenProject}
// // // // //               onDownloadPDF={handleDownloadPDF}
// // // // //             />
// // // // //           )}
// // // // //           {showColumn("Completed") && (
// // // // //             <ProjectList
// // // // //               title="Completed"
// // // // //               projects={projects.completed}
// // // // //               onOpen={handleOpenProject}
// // // // //               onDownloadPDF={handleDownloadPDF}
// // // // //             />
// // // // //           )}
// // // // //         </div>

// // // // //         <div className="right-column-placeholder">
// // // // //           <div className="empty-placeholder">
// // // // //             <p>Select a project from the left to open its Beneficiation page.</p>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default ProjectDashboard;


// // // // import React, { useState } from "react";
// // // // import ProjectList from "../components/ProjectList";
// // // // import ProjectModal from "../components/ProjectModal";
// // // // import { projectsData } from "../components/data/projectsData";
// // // // import "../styles/dashboard.css";
// // // // import { useNavigate } from "react-router-dom";

// // // // const ProjectDashboard = () => {
// // // //   const [projects] = useState(
// // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // //   );
// // // //   const [activeFilters, setActiveFilters] = useState(["All"]);
// // // //   const navigate = useNavigate();

// // // //   const showColumn = (status) =>
// // // //     activeFilters.includes("All") || activeFilters.includes(status);

// // // //   const handleOpenProject = (project) => {
// // // //     navigate(`/beneficiation/${project.id}`);
// // // //   };

// // // //   return (
// // // //     <div className="dashboard-page">
// // // //       <div className="dashboard-container">
// // // //         <h2 className="dashboard-title">Projects Dashboard</h2>

// // // //         <div className="dashboard-content">
// // // //           <div className="left-column">
// // // //             {showColumn("Under Review") && (
// // // //               <ProjectList
// // // //                 title="Under Review"
// // // //                 projects={projects.underReview}
// // // //                 onOpen={handleOpenProject}
// // // //               />
// // // //             )}
// // // //             {showColumn("Ongoing") && (
// // // //               <ProjectList
// // // //                 title="Ongoing"
// // // //                 projects={projects.ongoing}
// // // //                 onOpen={handleOpenProject}
// // // //               />
// // // //             )}
// // // //             {showColumn("Completed") && (
// // // //               <ProjectList
// // // //                 title="Completed"
// // // //                 projects={projects.completed}
// // // //                 onOpen={handleOpenProject}
// // // //               />
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ProjectDashboard;





// // // import React, { useState } from "react";
// // // import Navbar from "../components/Navbar";
// // // import ProjectList from "../components/ProjectList";
// // // import { projectsData } from "../components/data/projectsData";
// // // import "../styles/dashboard.css";

// // // const ProjectDashboard = () => {
// // //   // ✅ Initialize projects safely (fallback to empty categories if missing)
// // //   const [projects, setProjects] = useState({
// // //     ongoing: projectsData?.ongoing || [],
// // //     completed: projectsData?.completed || [],
// // //     inprogress: projectsData?.inprogress || [],
// // //   });

// // //   // ✅ Add new project handler
// // //   const handleAddProject = (newProject) => {
// // //     const statusKey =
// // //       newProject.status?.toLowerCase().replace(" ", "") || "ongoing";
// // //     setProjects((prev) => ({
// // //       ...prev,
// // //       [statusKey]: [...(prev[statusKey] || []), newProject],
// // //     }));
// // //   };

// // //   // ✅ Refresh button handler
// // //   const handleRefresh = () => {
// // //     window.location.reload();
// // //   };

// // //   return (
// // //     <>
// // //       {/* Top Navigation Bar */}
// // //       <Navbar onAddProject={handleAddProject} onRefresh={handleRefresh} />

// // //       {/* Main Dashboard Content */}
// // //       <div className="dashboard-page">
// // //         <h2 className="dashboard-title">Projects Dashboard</h2>

// // //         <div className="project-columns">
// // //           <ProjectList title="Ongoing Projects" projects={projects.ongoing} />
// // //           <ProjectList title="Completed Projects" projects={projects.completed} />
// // //           <ProjectList title="In Progress Projects" projects={projects.inprogress} />
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default ProjectDashboard;


// // import React, { useState } from "react";
// // import ProjectList from "../components/ProjectList";
// // import { projectsData } from "../components/data/projectsData";
// // import "../styles/dashboard.css";

// // const ProjectDashboard = () => {
// //   const [projects, setProjects] = useState({
// //     ongoing: projectsData?.ongoing || [],
// //     completed: projectsData?.completed || [],
// //     inprogress: projectsData?.inprogress || [],
// //   });

// //   const handleAddProject = (newProject) => {
// //     const key = newProject.status?.toLowerCase().replace(" ", "") || "ongoing";
// //     setProjects((prev) => ({
// //       ...prev,
// //       [key]: [...(prev[key] || []), newProject],
// //     }));
// //   };

// //   return (
// //     <div className="dashboard-page">
// //       <h2 className="dashboard-title">Projects Dashboard</h2>
// //       <div className="project-columns">
// //         <ProjectList title="Ongoing Projects" projects={projects.ongoing} />
// //         <ProjectList title="Completed Projects" projects={projects.completed} />
// //         <ProjectList title="In Progress Projects" projects={projects.inprogress} />
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProjectDashboard;




// // src/components/ProjectDashboard.jsx
// import React, { useState, useEffect } from "react";
// import Navbar from "./Navbar";
// import "./ProjectDashboard.css";

// const ProjectDashboard = () => {
//   const [projects, setProjects] = useState([]);

//   // Load from localStorage when page loads
//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("projects")) || [];
//     setProjects(stored);
//   }, []);

//   const handleAddProject = (newProject) => {
//     setProjects((prev) => [...prev, newProject]);
//   };

//   const handleRefresh = () => {
//     const stored = JSON.parse(localStorage.getItem("projects")) || [];
//     setProjects(stored);
//   };

//   return (
//     <div className="dashboard-container">
//       <Navbar onAdd={handleAddProject} onRefresh={handleRefresh} projects={projects} />

//       <div className="project-list">
//         <h2>Projects</h2>
//         {projects.length === 0 ? (
//           <p>No projects added yet.</p>
//         ) : (
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Client</th>
//                 <th>Status</th>
//                 <th>Start</th>
//                 <th>End</th>
//               </tr>
//             </thead>
//             <tbody>
//               {projects.map((p) => (
//                 <tr key={p.id}>
//                   <td>{p.name}</td>
//                   <td>{p.client}</td>
//                   <td>{p.status}</td>
//                   <td>{p.startDate}</td>
//                   <td>{p.endDate}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProjectDashboard;


import React, { useState, useEffect } from "react";
import { Plus, FileText, FolderOpen, Download } from "lucide-react";
import "./dashboard.css";

const ProjectDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", status: "" });

  // ✅ Load stored projects from localStorage when app starts
  useEffect(() => {
    const savedProjects = localStorage.getItem("projects");
    if (savedProjects) setProjects(JSON.parse(savedProjects));
  }, []);

  // ✅ Save projects to localStorage every time they change
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = () => {
    if (newProject.name.trim() && newProject.status.trim()) {
      const newEntry = {
        id: Date.now(),
        name: newProject.name,
        status: newProject.status,
        createdAt: new Date().toLocaleString(),
      };
      setProjects([...projects, newEntry]);
      setNewProject({ name: "", status: "" });
      setShowModal(false);
    } else {
      alert("Please fill in all fields.");
    }
  };

  // ✅ Export all projects as a JSON file
  const handleExportProjects = () => {
    const data = JSON.stringify(projects, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "projects_data.json";
    link.click();
  };

  return (
    <div className="dashboard-container">
      {/* Header Section */}
      <div className="dashboard-header">
        <h2>📁 My Projects</h2>
      </div>

      {/* Fixed Top Buttons */}
      <div className="fixed-buttons">
        <button className="add-btn" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Project
        </button>
        <button className="export-btn" onClick={handleExportProjects}>
          <Download size={18} /> Export Data
        </button>
      </div>

      {/* Project Cards */}
      <div className="project-grid">
        {projects.length === 0 ? (
          <p className="empty-text">No projects yet. Add one!</p>
        ) : (
          projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.name}</h3>
              <p>Status: <strong>{project.status}</strong></p>
              <p className="created-date">
                Created: {project.createdAt}
              </p>
              <div className="card-actions">
                <button className="open-btn">
                  <FolderOpen size={14} /> Open
                </button>
                <button className="pdf-btn">
                  <FileText size={14} /> Download PDF
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Adding New Project */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Project</h3>
            <input
              type="text"
              placeholder="Enter Project Name"
              value={newProject.name}
              onChange={(e) =>
                setNewProject({ ...newProject, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Enter Status (e.g., In Progress, Completed)"
              value={newProject.status}
              onChange={(e) =>
                setNewProject({ ...newProject, status: e.target.value })
              }
            />
            <div className="modal-buttons">
              <button onClick={handleAddProject}>Save</button>
              <button
                className="cancel"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDashboard;
