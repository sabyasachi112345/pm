// // // // // // import React, { useState } from "react";
// // // // // // import Navbar from "./Navbar";
// // // // // // import ProjectList from "./ProjectList";
// // // // // // import BeneficiationSection from "./BeneficiationSection";
// // // // // // import { projectsData } from "./data/projectsData";
// // // // // // import jsPDF from "jspdf";
// // // // // // import "jspdf-autotable";
// // // // // // import { ToastContainer, toast } from "react-toastify";
// // // // // // import 'react-toastify/dist/ReactToastify.css';
// // // // // // import "./dashboard.css";

// // // // // // const ProjectDashboard = () => {
// // // // // //   const [projects] = useState(
// // // // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // // // //   );
// // // // // //   const [selectedProject, setSelectedProject] = useState(null);
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   const handleProjectPDF = async (project) => {
// // // // // //     try {
// // // // // //       setLoading(true); // start loading

// // // // // //       // Simulate a small delay for better UX (optional)
// // // // // //       await new Promise((res) => setTimeout(res, 500));

// // // // // //       const doc = new jsPDF();

// // // // // //       const logoUrl =
// // // // // //         "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";
// // // // // //       doc.addImage(logoUrl, "PNG", 14, 10, 20, 20);

// // // // // //       doc.setFontSize(18);
// // // // // //       doc.text("Project Detail Report", 105, 20, { align: "center" });

// // // // // //       const currentDate = new Date().toLocaleString();
// // // // // //       doc.setFontSize(10);
// // // // // //       doc.text(`Generated on: ${currentDate}`, 195, 15, { align: "right" });

// // // // // //       doc.setFontSize(12);
// // // // // //       doc.text(`Project Name: ${project.name || "—"}`, 14, 40);
// // // // // //       doc.text(`Client: ${project.client || "—"}`, 14, 50);
// // // // // //       doc.text(`Location: ${project.location || "—"}`, 14, 60);
// // // // // //       doc.text(`Status: ${project.status || "—"}`, 14, 70);

// // // // // //       doc.autoTable({
// // // // // //         startY: 85,
// // // // // //         head: [["Task", "Assigned To", "Progress", "Remarks"]],
// // // // // //         body: [
// // // // // //           ["Survey", "Team A", "Done", "Site ready"],
// // // // // //           ["Installation", "Team B", "Ongoing", "90% Complete"],
// // // // // //         ],
// // // // // //         styles: { fontSize: 10, cellPadding: 4 },
// // // // // //         headStyles: { fillColor: [78, 84, 200] },
// // // // // //       });

// // // // // //       doc.save(`${project.name || "Project"}_Report.pdf`);

// // // // // //       toast.success("PDF downloaded successfully! 🎉");
// // // // // //     } catch (err) {
// // // // // //       console.error(err);
// // // // // //       toast.error("Failed to generate PDF!");
// // // // // //     } finally {
// // // // // //       setLoading(false); // stop loading
// // // // // //     }
// // // // // //   };

// // // // // //   const handleExportAllPDF = async () => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       await new Promise((res) => setTimeout(res, 500));

// // // // // //       const doc = new jsPDF();
// // // // // //       const logoUrl =
// // // // // //         "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";
// // // // // //       doc.addImage(logoUrl, "PNG", 14, 10, 20, 20);

// // // // // //       doc.setFontSize(18);
// // // // // //       doc.text("Project Summary Report", 105, 20, { align: "center" });

// // // // // //       const currentDate = new Date().toLocaleString();
// // // // // //       doc.setFontSize(10);
// // // // // //       doc.text(`Generated on: ${currentDate}`, 195, 15, { align: "right" });

// // // // // //       const allProjects = [
// // // // // //         ...projects.underReview.map((p) => ({ ...p, status: "Under Review" })),
// // // // // //         ...projects.ongoing.map((p) => ({ ...p, status: "Ongoing" })),
// // // // // //         ...projects.completed.map((p) => ({ ...p, status: "Completed" })),
// // // // // //       ];

// // // // // //       const tableColumn = ["Project Name", "Client", "Location", "Status"];
// // // // // //       const tableRows = [];

// // // // // //       allProjects.forEach((proj) => {
// // // // // //         tableRows.push([
// // // // // //           proj.name || "—",
// // // // // //           proj.client || "—",
// // // // // //           proj.location || "—",
// // // // // //           proj.status,
// // // // // //         ]);
// // // // // //       });

// // // // // //       doc.autoTable({
// // // // // //         startY: 35,
// // // // // //         head: [tableColumn],
// // // // // //         body: tableRows,
// // // // // //         styles: { fontSize: 10, cellPadding: 4 },
// // // // // //         headStyles: { fillColor: [78, 84, 200] },
// // // // // //       });

// // // // // //       doc.save("Project_Summary_Report.pdf");

// // // // // //       toast.success("Summary PDF downloaded successfully! 🎉");
// // // // // //     } catch (err) {
// // // // // //       console.error(err);
// // // // // //       toast.error("Failed to generate summary PDF!");
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="page-root">
// // // // // //       <Navbar
// // // // // //         onAdd={() => alert("Add Project Clicked")}
// // // // // //         onExport={handleExportAllPDF}
// // // // // //         onRefresh={() => window.location.reload()}
// // // // // //         onSearch={(val) => console.log("Searching:", val)}
// // // // // //       />

// // // // // //       {/* Loading overlay */}
// // // // // //       {loading && (
// // // // // //         <div className="loading-overlay">
// // // // // //           <div className="spinner"></div>
// // // // // //           <p>Generating PDF...</p>
// // // // // //         </div>
// // // // // //       )}

// // // // // //       <div className="dashboard">
// // // // // //         {/* Left Column */}
// // // // // //         <div className="left-column">
// // // // // //           <ProjectList
// // // // // //             title="Under Review"
// // // // // //             projects={projects.underReview}
// // // // // //             onOpen={setSelectedProject}
// // // // // //             onPDF={handleProjectPDF}
// // // // // //           />
// // // // // //           <ProjectList
// // // // // //             title="Ongoing"
// // // // // //             projects={projects.ongoing}
// // // // // //             onOpen={setSelectedProject}
// // // // // //             onPDF={handleProjectPDF}
// // // // // //           />
// // // // // //           <ProjectList
// // // // // //             title="Completed"
// // // // // //             projects={projects.completed}
// // // // // //             onOpen={setSelectedProject}
// // // // // //             onPDF={handleProjectPDF}
// // // // // //           />
// // // // // //         </div>

// // // // // //         {/* Right Column */}
// // // // // //         <div className="right-column-placeholder">
// // // // // //           {!selectedProject && (
// // // // // //             <div className="empty-hint">
// // // // // //               Select a project from the lists to view details.
// // // // // //             </div>
// // // // // //           )}

// // // // // //           {selectedProject && (
// // // // // //             <div className="selected-project-panel">
// // // // // //               <div className="selected-header">
// // // // // //                 <h3>{selectedProject.name || "Project"}</h3>
// // // // // //                 <div className="meta">
// // // // // //                   <span>Status: {selectedProject.status || "—"}</span>
// // // // // //                   <span>Client: {selectedProject.client || "—"}</span>
// // // // // //                   <span>Location: {selectedProject.location || "—"}</span>
// // // // // //                 </div>
// // // // // //               </div>

// // // // // //               <BeneficiationSection project={selectedProject} />
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* Toast container */}
// // // // // //       <ToastContainer position="top-right" autoClose={3000} />
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default ProjectDashboard;






// // // // // import React, { useState } from "react";
// // // // // import Navbar from "./Navbar";
// // // // // import ProjectList from "./ProjectList";
// // // // // import BeneficiationSection from "./BeneficiationSection";
// // // // // import { projectsData } from "./data/projectsData";
// // // // // import jsPDF from "jspdf";
// // // // // import "jspdf-autotable";
// // // // // import { ToastContainer, toast } from "react-toastify";
// // // // // import 'react-toastify/dist/ReactToastify.css';
// // // // // import "./dashboard.css";

// // // // // const ProjectDashboard = () => {
// // // // //   const [projects] = useState(
// // // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // // //   );
// // // // //   const [selectedProject, setSelectedProject] = useState(null);
// // // // //   const [loading, setLoading] = useState(false);

// // // // //   const handleProjectPDF = async (project) => {
// // // // //     try {
// // // // //       setLoading(true); // start loading

// // // // //       // Simulate a small delay for better UX (optional)
// // // // //       await new Promise((res) => setTimeout(res, 500));

// // // // //       const doc = new jsPDF();

// // // // //       const logoUrl =
// // // // //         "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";
// // // // //       doc.addImage(logoUrl, "PNG", 14, 10, 20, 20);

// // // // //       doc.setFontSize(18);
// // // // //       doc.text("Project Detail Report", 105, 20, { align: "center" });

// // // // //       const currentDate = new Date().toLocaleString();
// // // // //       doc.setFontSize(10);
// // // // //       doc.text(`Generated on: ${currentDate}`, 195, 15, { align: "right" });

// // // // //       doc.setFontSize(12);
// // // // //       doc.text(`Project Name: ${project.name || "—"}`, 14, 40);
// // // // //       doc.text(`Client: ${project.client || "—"}`, 14, 50);
// // // // //       doc.text(`Location: ${project.location || "—"}`, 14, 60);
// // // // //       doc.text(`Status: ${project.status || "—"}`, 14, 70);

// // // // //       doc.autoTable({
// // // // //         startY: 85,
// // // // //         head: [["Task", "Assigned To", "Progress", "Remarks"]],
// // // // //         body: [
// // // // //           ["Survey", "Team A", "Done", "Site ready"],
// // // // //           ["Installation", "Team B", "Ongoing", "90% Complete"],
// // // // //         ],
// // // // //         styles: { fontSize: 10, cellPadding: 4 },
// // // // //         headStyles: { fillColor: [78, 84, 200] },
// // // // //       });

// // // // //       doc.save(`${project.name || "Project"}_Report.pdf`);

// // // // //       toast.success("PDF downloaded successfully! 🎉");
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       toast.error("Failed to generate PDF!");
// // // // //     } finally {
// // // // //       setLoading(false); // stop loading
// // // // //     }
// // // // //   };

// // // // //   const handleExportAllPDF = async () => {
// // // // //     try {
// // // // //       setLoading(true);
// // // // //       await new Promise((res) => setTimeout(res, 500));

// // // // //       const doc = new jsPDF();
// // // // //       const logoUrl =
// // // // //         "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";
// // // // //       doc.addImage(logoUrl, "PNG", 14, 10, 20, 20);

// // // // //       doc.setFontSize(18);
// // // // //       doc.text("Project Summary Report", 105, 20, { align: "center" });

// // // // //       const currentDate = new Date().toLocaleString();
// // // // //       doc.setFontSize(10);
// // // // //       doc.text(`Generated on: ${currentDate}`, 195, 15, { align: "right" });

// // // // //       const allProjects = [
// // // // //         ...projects.underReview.map((p) => ({ ...p, status: "Under Review" })),
// // // // //         ...projects.ongoing.map((p) => ({ ...p, status: "Ongoing" })),
// // // // //         ...projects.completed.map((p) => ({ ...p, status: "Completed" })),
// // // // //       ];

// // // // //       const tableColumn = ["Project Name", "Client", "Location", "Status"];
// // // // //       const tableRows = [];

// // // // //       allProjects.forEach((proj) => {
// // // // //         tableRows.push([
// // // // //           proj.name || "—",
// // // // //           proj.client || "—",
// // // // //           proj.location || "—",
// // // // //           proj.status,
// // // // //         ]);
// // // // //       });

// // // // //       doc.autoTable({
// // // // //         startY: 35,
// // // // //         head: [tableColumn],
// // // // //         body: tableRows,
// // // // //         styles: { fontSize: 10, cellPadding: 4 },
// // // // //         headStyles: { fillColor: [78, 84, 200] },
// // // // //       });

// // // // //       doc.save("Project_Summary_Report.pdf");

// // // // //       toast.success("Summary PDF downloaded successfully! 🎉");
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       toast.error("Failed to generate summary PDF!");
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="page-root">
// // // // //       <Navbar
// // // // //         onAdd={() => alert("Add Project Clicked")}
// // // // //         onExport={handleExportAllPDF}
// // // // //         onRefresh={() => window.location.reload()}
// // // // //         onSearch={(val) => console.log("Searching:", val)}
// // // // //       />

// // // // //       {/* Loading overlay */}
// // // // //       {loading && (
// // // // //         <div className="loading-overlay">
// // // // //           <div className="spinner"></div>
// // // // //           <p>Generating PDF...</p>
// // // // //         </div>
// // // // //       )}

// // // // //       <div className="dashboard">
// // // // //         {/* Left Column */}
// // // // //         <div className="left-column">
// // // // //           <ProjectList
// // // // //             title="Under Review"
// // // // //             projects={projects.underReview}
// // // // //             onOpen={setSelectedProject}
// // // // //             onPDF={handleProjectPDF}
// // // // //           />
// // // // //           <ProjectList
// // // // //             title="Ongoing"
// // // // //             projects={projects.ongoing}
// // // // //             onOpen={setSelectedProject}
// // // // //             onPDF={handleProjectPDF}
// // // // //           />
// // // // //           <ProjectList
// // // // //             title="Completed"
// // // // //             projects={projects.completed}
// // // // //             onOpen={setSelectedProject}
// // // // //             onPDF={handleProjectPDF}
// // // // //           />
// // // // //         </div>

// // // // //         {/* Right Column */}
// // // // //         <div className="right-column-placeholder">
// // // // //           {!selectedProject && (
// // // // //             <div className="empty-hint">
// // // // //               Select a project from the lists to view details.
// // // // //             </div>
// // // // //           )}

// // // // //           {selectedProject && (
// // // // //             <div className="selected-project-panel">
// // // // //               <div className="selected-header">
// // // // //                 <h3>{selectedProject.name || "Project"}</h3>
// // // // //                 <div className="meta">
// // // // //                   <span>Status: {selectedProject.status || "—"}</span>
// // // // //                   <span>Client: {selectedProject.client || "—"}</span>
// // // // //                   <span>Location: {selectedProject.location || "—"}</span>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <BeneficiationSection project={selectedProject} />
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* Toast container */}
// // // // //       <ToastContainer position="top-right" autoClose={3000} />
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default ProjectDashboard;



// // // // // src/components/ProjectDashboard.jsx
// // // // import React, { useState } from "react";
// // // // import Navbar from "./Navbar";
// // // // import ProjectList from "./ProjectList";
// // // // import ProjectModal from "./ProjectModal";
// // // // import { projectsData } from "./data/projectsData"; // adjust path as needed
// // // // import "./dashboard.css";
// // // // import BeneficiationSection from "./BeneficiationSection";


// // // // const ProjectDashboard = () => {
// // // //   const [projects] = useState(
// // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // //   );
// // // //   const [selectedProject, setSelectedProject] = useState(null);

// // // //   // For demo: you can select a project from lists; fallback demo project shown when none selected.
// // // //   const demoProject = {
// // // //     id: 1,
// // // //     name: "Beneficiation",
// // // //     client: "SJSPL",
// // // //     location: "Raipur",
// // // //     status: "Ongoing",
// // // //     value: "450000000",
// // // //   };

// // // //   return (
// // // //     <div className="page-root">
// // // //       <Navbar
// // // //         onAdd={() => alert("Add Project Clicked")}
// // // //         onExport={() => alert("Export Clicked")}
// // // //         onRefresh={() => window.location.reload()}
// // // //         onSearch={(val) => console.log("Searching:", val)}
// // // //       />

// // // //       <div className="dashboard">
// // // //         <div className="left-column">
// // // //           <ProjectList
// // // //             title="Under Review"
// // // //             projects={projects.underReview}
// // // //             onOpen={setSelectedProject}
// // // //           />
// // // //           <ProjectList
// // // //             title="Ongoing"
// // // //             projects={projects.ongoing}
// // // //             onOpen={setSelectedProject}
// // // //           />
// // // //           <ProjectList
// // // //             title="Completed"
// // // //             projects={projects.completed}
// // // //             onOpen={setSelectedProject}
// // // //           />
// // // //         </div>

// // // //         <div className="right-column-placeholder">
// // // //           {/* If the user hasn't selected a project, show the demo quickly */}
// // // //           <div className="selected-project-panel">
// // // //             <div className="selected-header">
// // // //               <h3>{selectedProject?.name ?? demoProject.name}</h3>
// // // //               <div className="meta">
// // // //                 <span>Status: {selectedProject?.status ?? demoProject.status}</span>
// // // //                 <span>Client: {selectedProject?.client ?? demoProject.client}</span>
// // // //                 <span>Location: {selectedProject?.location ?? demoProject.location}</span>
// // // //               </div>
// // // //             </div>

// // // //             {/* Show Beneficiation for selected project or demoProject */}
// // // //             <BeneficiationSection project={selectedProject ?? demoProject} />
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {selectedProject && (
// // // //         <ProjectModal
// // // //           project={selectedProject}
// // // //           onClose={() => setSelectedProject(null)}
// // // //         />
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ProjectDashboard;


// // // // src/components/ProjectDashboard.jsx
// // // // import React, { useState } from "react";
// // // // import Navbar from "./Navbar";
// // // // import ProjectList from "./ProjectList";
// // // // import ProjectModal from "./ProjectModal";
// // // // import { projectsData } from "./data/projectsData";
// // // // import BeneficiationSection from "./BeneficiationSection";
// // // // import "./dashboard.css";

// // // // const ProjectDashboard = () => {
// // // //   const [projects] = useState(
// // // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // // //   );
// // // //   const [selectedProject, setSelectedProject] = useState(null);

// // // //   const demoProject = {
// // // //     id: 1,
// // // //     name: "Beneficiation",
// // // //     client: "SJSPL",
// // // //     location: "Raipur",
// // // //     status: "Ongoing",
// // // //     value: "450000000",
// // // //   };

// // // //   return (
// // // //     <div className="page-root">
// // // //       <Navbar
// // // //         onAdd={() => alert("Add Project Clicked")}
// // // //         onExport={() => alert("Export Clicked")}
// // // //         onRefresh={() => window.location.reload()}
// // // //         onSearch={(val) => console.log("Searching:", val)}
// // // //       />

// // // //       <div className="dashboard">
// // // //         <div className="left-column">
// // // //           <ProjectList
// // // //             title="Under Review"
// // // //             projects={projects.underReview}
// // // //             onOpen={setSelectedProject}
// // // //           />
// // // //           <ProjectList
// // // //             title="Ongoing"
// // // //             projects={projects.ongoing}
// // // //             onOpen={setSelectedProject}
// // // //           />
// // // //           <ProjectList
// // // //             title="Completed"
// // // //             projects={projects.completed}
// // // //             onOpen={setSelectedProject}
// // // //           />
// // // //         </div>

// // // //         <div className="right-column-placeholder">
// // // //           <div className="selected-project-panel">
// // // //             <div className="selected-header">
// // // //               <h3>{selectedProject?.name ?? demoProject.name}</h3>
// // // //               <div className="meta">
// // // //                 <span>Status: {selectedProject?.status ?? demoProject.status}</span>
// // // //                 <span>Client: {selectedProject?.client ?? demoProject.client}</span>
// // // //                 <span>Location: {selectedProject?.location ?? demoProject.location}</span>
// // // //               </div>
// // // //             </div>

// // // //             {/* Beneficiation Section */}
// // // //             <BeneficiationSection project={selectedProject ?? demoProject} />
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {selectedProject && (
// // // //         <ProjectModal
// // // //           project={selectedProject}
// // // //           onClose={() => setSelectedProject(null)}
// // // //         />
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ProjectDashboard;



// // // import React, { useState } from "react";
// // // import Navbar from "./Navbar";
// // // import ProjectList from "./ProjectList";
// // // import ProjectModal from "./ProjectModal";
// // // import { projectsData } from "./data/projectsData";
// // // import BeneficiationSection from "./BeneficiationSection";
// // // import "./dashboard.css";

// // // const ProjectDashboard = () => {
// // //   const [projects] = useState(
// // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // //   );
// // //   const [selectedProject, setSelectedProject] = useState(null);

// // //   return (
// // //     <div className="page-root">
// // //       <Navbar
// // //         onAdd={() => alert("Add Project Clicked")}
// // //         onExport={() => alert("Export Clicked")}
// // //         onRefresh={() => window.location.reload()}
// // //         onSearch={(val) => console.log("Searching:", val)}
// // //       />

// // //       <div className="dashboard">
// // //         {/* LEFT SIDE PROJECT LIST */}
// // //         <div className="left-column">
// // //           <ProjectList
// // //             title="Under Review"
// // //             projects={projects.underReview}
// // //             onOpen={setSelectedProject}
// // //           />
// // //           <ProjectList
// // //             title="Ongoing"
// // //             projects={projects.ongoing}
// // //             onOpen={setSelectedProject}
// // //           />
// // //           <ProjectList
// // //             title="Completed"
// // //             projects={projects.completed}
// // //             onOpen={setSelectedProject}
// // //           />
// // //         </div>

// // //         {/* RIGHT SIDE DYNAMIC VIEW */}
// // //         <div className="right-column-placeholder">
// // //           {!selectedProject ? (
// // //             <div className="empty-placeholder">
// // //               <p>Select a project from the left to view its details.</p>
// // //             </div>
// // //           ) : (
// // //             <div className="selected-project-panel">
// // //               <div className="selected-header">
// // //                 <h3>{selectedProject.name}</h3>
// // //                 <div className="meta">
// // //                   <span>Status: {selectedProject.status}</span>
// // //                   <span>Client: {selectedProject.client}</span>
// // //                   <span>Location: {selectedProject.location}</span>
// // //                 </div>
// // //               </div>

// // //               {/* Beneficiation Section */}
// // //               <BeneficiationSection project={selectedProject} />
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* PROJECT MODAL (OPTIONAL POPUP) */}
// // //       {selectedProject && (
// // //         <ProjectModal
// // //           project={selectedProject}
// // //           onClose={() => setSelectedProject(null)}
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default ProjectDashboard;


// // // import React, { useState } from "react";
// // // import Navbar from "./Navbar";
// // // import ProjectList from "./ProjectList";
// // // import ProjectModal from "./ProjectModal";
// // // import { projectsData } from "./data/projectsData";
// // // import BeneficiationSection from "./BeneficiationSection";
// // // import "./dashboard.css";

// // // const ProjectDashboard = () => {
// // //   const [projects] = useState(
// // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // //   );
// // //   const [selectedProject, setSelectedProject] = useState(null);
// // //   const [activeFilters, setActiveFilters] = useState(["All"]);

// // //   // Function to determine which columns to show
// // //   const showColumn = (status) =>
// // //     activeFilters.includes("All") || activeFilters.includes(status);

// // //   return (
// // //     <div className="page-root">
// // //       <Navbar
// // //         onAdd={() => alert("Add Project Clicked")}
// // //         onExport={() => alert("Export Clicked")}
// // //         onRefresh={() => window.location.reload()}
// // //         onSearch={(val) => console.log("Searching:", val)}
// // //         onFilterChange={setActiveFilters}
// // //       />

// // //       <div className="dashboard">
// // //         {/* LEFT SIDE PROJECT LIST */}
// // //         <div className="left-column">
// // //           {showColumn("Under Review") && (
// // //             <ProjectList
// // //               title="Under Review"
// // //               projects={projects.underReview}
// // //               onOpen={setSelectedProject}
// // //             />
// // //           )}
// // //           {showColumn("Ongoing") && (
// // //             <ProjectList
// // //               title="Ongoing"
// // //               projects={projects.ongoing}
// // //               onOpen={setSelectedProject}
// // //             />
// // //           )}
// // //           {showColumn("Completed") && (
// // //             <ProjectList
// // //               title="Completed"
// // //               projects={projects.completed}
// // //               onOpen={setSelectedProject}
// // //             />
// // //           )}
// // //         </div>

// // //         {/* RIGHT SIDE DYNAMIC VIEW */}
// // //         <div className="right-column-placeholder">
// // //           {!selectedProject ? (
// // //             <div className="empty-placeholder">
// // //               <p>Select a project from the left to view its details.</p>
// // //             </div>
// // //           ) : (
// // //             <div className="selected-project-panel">
// // //               <div className="selected-header">
// // //                 <h3>{selectedProject.name}</h3>
// // //                 <div className="meta">
// // //                   <span>Status: {selectedProject.status}</span>
// // //                   <span>Client: {selectedProject.client}</span>
// // //                   <span>Location: {selectedProject.location}</span>
// // //                 </div>
// // //               </div>

// // //               <BeneficiationSection project={selectedProject} />
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* PROJECT MODAL (OPTIONAL POPUP) */}
// // //       {selectedProject && (
// // //         <ProjectModal
// // //           project={selectedProject}
// // //           onClose={() => setSelectedProject(null)}
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default ProjectDashboard;


// // // import React, { useState } from "react";
// // // import Navbar from "./Navbar";
// // // import ProjectList from "./ProjectList";
// // // import ProjectModal from "./ProjectModal";
// // // import { projectsData } from "./data/projectsData";
// // // import BeneficiationSection from "./BeneficiationSection";
// // // import "./dashboard.css";

// // // const ProjectDashboard = () => {
// // //   const [projects] = useState(
// // //     projectsData || { underReview: [], ongoing: [], completed: [] }
// // //   );
// // //   const [selectedProject, setSelectedProject] = useState(null);
// // //   const [activeFilters, setActiveFilters] = useState(["All"]);

// // //   // Function to determine which columns to show
// // //   const showColumn = (status) =>
// // //     activeFilters.includes("All") || activeFilters.includes(status);

// // //   return (
// // //     <div className="page-root">
// // //       <Navbar
// // //         onAdd={() => alert("Add Project Clicked")}
// // //         onExport={() => alert("Export Clicked")}
// // //         onRefresh={() => window.location.reload()}
// // //         onSearch={(val) => console.log("Searching:", val)}
// // //         onFilterChange={setActiveFilters}
// // //       />

// // //       <div className="dashboard">
// // //         {/* LEFT SIDE PROJECT LIST */}
// // //         <div className="left-column">
// // //           {showColumn("Under Review") && (
// // //             <ProjectList
// // //               title="Under Review"
// // //               projects={projects.underReview}
// // //               onOpen={setSelectedProject}
// // //             />
// // //           )}
// // //           {showColumn("Ongoing") && (
// // //             <ProjectList
// // //               title="Ongoing"
// // //               projects={projects.ongoing}
// // //               onOpen={setSelectedProject}
// // //             />
// // //           )}
// // //           {showColumn("Completed") && (
// // //             <ProjectList
// // //               title="Completed"
// // //               projects={projects.completed}
// // //               onOpen={setSelectedProject}
// // //             />
// // //           )}
// // //         </div>

// // //         {/* RIGHT SIDE DYNAMIC VIEW */}
// // //         <div className="right-column-placeholder">
// // //           {!selectedProject ? (
// // //             <div className="empty-placeholder">
// // //               <p>Select a project from the left to view its details.</p>
// // //             </div>
// // //           ) : (
// // //             <div className="selected-project-panel">
// // //               <div className="selected-header">
// // //                 <h3>{selectedProject.name}</h3>
// // //                 <div className="meta">
// // //                   <span>Status: {selectedProject.status}</span>
// // //                   <span>Client: {selectedProject.client}</span>
// // //                   <span>Location: {selectedProject.location}</span>
// // //                 </div>
// // //               </div>

// // //               <BeneficiationSection project={selectedProject} />
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* Removed footer completely */}
// // //     </div>
// // //   );
// // // };

// // // export default ProjectDashboard;


// // import React, { useState } from "react";
// // import Navbar from "./Navbar";
// // import ProjectList from "./ProjectList";
// // import ProjectModal from "./ProjectModal";
// // import { projectsData } from "./data/projectsData";
// // import BeneficiationSection from "./BeneficiationSection";
// // import "./dashboard.css";

// // const ProjectDashboard = () => {
// //   const [projects] = useState(
// //     projectsData || { underReview: [], ongoing: [], completed: [] }
// //   );
// //   const [selectedProject, setSelectedProject] = useState(null);
// //   const [activeFilters, setActiveFilters] = useState(["All"]);

// //   // Function to determine which columns to show
// //   const showColumn = (status) =>
// //     activeFilters.includes("All") || activeFilters.includes(status);

// //   // ✅ Handle PDF download
// //   const handleDownloadPDF = (pdfUrl, projectName) => {
// //     if (!pdfUrl) {
// //       alert(`No PDF available for ${projectName}`);
// //       return;
// //     }

// //     // Create a hidden link to trigger the download
// //     const link = document.createElement("a");
// //     link.href = pdfUrl;
// //     link.download = `${projectName}.pdf`;
// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);
// //   };

// //   return (
// //     <div className="page-root">
// //       <Navbar
// //         onAdd={() => alert("Add Project Clicked")}
// //         onExport={() => alert("Export Clicked")}
// //         onRefresh={() => window.location.reload()}
// //         onSearch={(val) => console.log("Searching:", val)}
// //         onFilterChange={setActiveFilters}
// //       />

// //       <div className="dashboard">
// //         {/* LEFT SIDE PROJECT LIST */}
// //         <div className="left-column">
// //           {showColumn("Under Review") && (
// //             <ProjectList
// //               title="Under Review"
// //               projects={projects.underReview}
// //               onOpen={setSelectedProject}
// //               onDownloadPDF={handleDownloadPDF} // ✅ pass PDF handler
// //             />
// //           )}
// //           {showColumn("Ongoing") && (
// //             <ProjectList
// //               title="Ongoing"
// //               projects={projects.ongoing}
// //               onOpen={setSelectedProject}
// //               onDownloadPDF={handleDownloadPDF}
// //             />
// //           )}
// //           {showColumn("Completed") && (
// //             <ProjectList
// //               title="Completed"
// //               projects={projects.completed}
// //               onOpen={setSelectedProject}
// //               onDownloadPDF={handleDownloadPDF}
// //             />
// //           )}
// //         </div>

// //         {/* RIGHT SIDE DYNAMIC VIEW */}
// //         <div className="right-column-placeholder">
// //           {!selectedProject ? (
// //             <div className="empty-placeholder">
// //               <p>Select a project from the left to view its details.</p>
// //             </div>
// //           ) : (
// //             <div className="selected-project-panel">
// //               <div className="selected-header">
// //                 <h3>{selectedProject.name}</h3>
// //                 <div className="meta">
// //                   <span>Status: {selectedProject.status}</span>
// //                   <span>Client: {selectedProject.client}</span>
// //                   <span>Location: {selectedProject.location}</span>
// //                 </div>
// //               </div>

// //               <BeneficiationSection project={selectedProject} />
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* Removed footer completely */}
// //     </div>
// //   );
// // };

// // export default ProjectDashboard;
// import React, { useState } from "react";
// import Navbar from "./Navbar";
// import ProjectList from "./ProjectList";
// import ProjectModal from "./ProjectModal";
// import { projectsData } from "./data/projectsData";
// import BeneficiationSection from "./BeneficiationSection";
// import "./dashboard.css";

// const ProjectDashboard = () => {
//   const [projects] = useState(
//     projectsData || { underReview: [], ongoing: [], completed: [] }
//   );
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [activeFilters, setActiveFilters] = useState(["All"]);

//   // Function to determine which columns to show
//   const showColumn = (status) =>
//     activeFilters.includes("All") || activeFilters.includes(status);

//   // ✅ Handle PDF download safely
//   const handleDownloadPDF = (pdfUrl, projectName) => {
//     if (!pdfUrl) {
//       console.log(`No PDF available for ${projectName}`);
//       return;
//     }

//     const link = document.createElement("a");
//     link.href = pdfUrl;
//     link.download = `${projectName}.pdf`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="page-root">
//       <Navbar
//         onAdd={() => alert("Add Project Clicked")}
//         onExport={() => alert("Export Clicked")}
//         onRefresh={() => window.location.reload()}
//         onSearch={(val) => console.log("Searching:", val)}
//         onFilterChange={setActiveFilters}
//       />

//       <div className="dashboard">
//         {/* LEFT SIDE PROJECT LIST */}
//         <div className="left-column">
//           {showColumn("Under Review") && (
//             <ProjectList
//               title="Under Review"
//               projects={projects.underReview}
//               onOpen={setSelectedProject}
//               onDownloadPDF={handleDownloadPDF}
//             />
//           )}
//           {showColumn("Ongoing") && (
//             <ProjectList
//               title="Ongoing"
//               projects={projects.ongoing}
//               onOpen={setSelectedProject}
//               onDownloadPDF={handleDownloadPDF}
//             />
//           )}
//           {showColumn("Completed") && (
//             <ProjectList
//               title="Completed"
//               projects={projects.completed}
//               onOpen={setSelectedProject}
//               onDownloadPDF={handleDownloadPDF}
//             />
//           )}
//         </div>

//         {/* RIGHT SIDE DYNAMIC VIEW */}
//         <div className="right-column-placeholder">
//           {!selectedProject ? (
//             <div className="empty-placeholder">
//               <p>Select a project from the left to view its details.</p>
//             </div>
//           ) : (
//             <div className="selected-project-panel">
//               <div className="selected-header">
//                 <h3>{selectedProject.name}</h3>
//                 <div className="meta">
//                   <span>Status: {selectedProject.status}</span>
//                   <span>Client: {selectedProject.client}</span>
//                   <span>Location: {selectedProject.location}</span>
//                 </div>
//               </div>

//               <BeneficiationSection project={selectedProject} />
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectDashboard;



// src/components/ProjectDashboard.jsx
import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import ProjectList from "./ProjectList";
import "./dashboard.css";

const ProjectDashboard = () => {
  const [projects, setProjects] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("projects");
    if (stored) setProjects(JSON.parse(stored));
  }, []);

  // Save to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = (project) => {
    setProjects([...projects, project]);
  };

  const handleRefresh = () => {
    const stored = localStorage.getItem("projects");
    setProjects(stored ? JSON.parse(stored) : []);
  };

  const handleExport = () => {
    const data = JSON.stringify(projects, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "projects_data.json";
    link.click();
  };

  return (
    <div className="dashboard-container">
      <Navbar
        onAdd={handleAddProject}
        onRefresh={handleRefresh}
        onExport={handleExport}
      />

      <div className="content-area">
        <ProjectList title="My Projects" projects={projects} />
      </div>
    </div>
  );
};

export default ProjectDashboard;
