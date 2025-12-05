// // import React, { useState, useEffect } from "react";
// // import { useNavigate, useLocation } from "react-router-dom";
// // import {
// //   LayoutDashboard,
// //   Briefcase,
// //   ClipboardList,
// //   Users,
// //   Plus,
// //   RefreshCcw,
// //   Search,
// // } from "lucide-react";
// // import AddProjectModal from "./AddProjectModal";
// // import "./Navbar.css";

// // const Navbar = ({ onAdd, onRefresh }) => {
// //   const [activeTab, setActiveTab] = useState("dashboard");
// //   const [search, setSearch] = useState("");
// //   const [showAddModal, setShowAddModal] = useState(false);
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   useEffect(() => {
// //     if (location.pathname.startsWith("/projects")) setActiveTab("projects");
// //     else if (location.pathname.startsWith("/beneficiation"))
// //       setActiveTab("beneficiation");
// //     else if (location.pathname.startsWith("/dpr")) setActiveTab("dpr");
// //     else if (location.pathname.startsWith("/employee"))
// //       setActiveTab("employee");
// //     else setActiveTab("dashboard");
// //   }, [location]);

// //   const handleNavClick = (tab, path) => {
// //     setActiveTab(tab);
// //     navigate(path);
// //   };

// //   return (
// //     <>
// //       <nav className="navbar">
// //         <div className="navbar-left">
// //           <span className="logo-text">PM Tool</span>
// //         </div>

// //         <div className="navbar-center">
// //           <button
// //             className={`nav-tab ${activeTab === "dashboard" ? "active" : ""}`}
// //             onClick={() => handleNavClick("dashboard", "/")}
// //           >
// //             <LayoutDashboard size={16} /> Dashboard
// //           </button>

// //           <button
// //             className={`nav-tab ${activeTab === "projects" ? "active" : ""}`}
// //             onClick={() => handleNavClick("projects", "/projects")}
// //           >
// //             <Briefcase size={16} /> Projects
// //           </button>

// //           <button
// //             className={`nav-tab ${activeTab === "dpr" ? "active" : ""}`}
// //             onClick={() => handleNavClick("dpr", "/dpr")}
// //           >
// //             <ClipboardList size={16} /> DPR
// //           </button>

// //           <button
// //             className={`nav-tab ${activeTab === "employee" ? "active" : ""}`}
// //             onClick={() => handleNavClick("employee", "/employee")}
// //           >
// //             <Users size={16} /> Employee Management
// //           </button>
// //         </div>
// //       </nav>

// //       {activeTab === "projects" && (
// //         <div className="project-toolbar">
// //           <button className="toolbar-btn" onClick={() => setShowAddModal(true)}>
// //             <Plus size={14} /> Add
// //           </button>

// //           <button className="toolbar-btn" onClick={onRefresh}>
// //             <RefreshCcw size={14} /> Refresh
// //           </button>

// //           <div className="search-box">
// //             <Search size={14} />
// //             <input
// //               type="text"
// //               placeholder="Search projects..."
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //             />
// //           </div>
// //         </div>
// //       )}

// //       {showAddModal && (
// //         <AddProjectModal
// //           onClose={() => setShowAddModal(false)}
// //           onAdd={(data) => {
// //             onAdd(data);
// //             setShowAddModal(false);
// //           }}
// //         />
// //       )}
// //     </>
// //   );
// // };

// // export default Navbar;


// // src/components/Navbar.jsx
// import React, { useState, useEffect } from "react";
// import { useNavigate, useLocation, Link } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Briefcase,
//   ClipboardList,
//   Users,
//   Plus,
//   RefreshCcw,
//   Search,
// } from "lucide-react";

// import AddProjectModal from "./AddProjectModal";
// import "./Navbar.css";

// const Navbar = ({ onAdd, onRefresh }) => {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [search, setSearch] = useState("");
//   const [showAddModal, setShowAddModal] = useState(false);

//   const navigate = useNavigate();
//   const location = useLocation();

//   // --------------------------------------------
//   // Detect active tab based on route
//   // --------------------------------------------
//   useEffect(() => {
//     if (location.pathname.startsWith("/projects")) setActiveTab("projects");
//     else if (location.pathname.startsWith("/active-projects"))
//       setActiveTab("active-projects");
//     else if (location.pathname.startsWith("/dpr")) setActiveTab("dpr");
//     else if (location.pathname.startsWith("/employee")) setActiveTab("employee");
//     else setActiveTab("dashboard");
//   }, [location]);

//   const handleNavClick = (tab, path) => {
//     setActiveTab(tab);
//     navigate(path);
//   };

//   // --------------------------------------------
//   // Add a new project (MySQL → API → UI)
//   // --------------------------------------------
//   const handleAddProject = async (projectData) => {
//     try {
//       const res = await fetch("http://localhost:5000/api/projects", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(projectData),
//       });

//       if (!res.ok) throw new Error("Failed to save project");

//       const savedData = await res.json();

//       // lift state to parent
//       onAdd && onAdd(savedData);

//       alert("✅ Project added successfully!");
//       setShowAddModal(false);

//       // auto-refresh
//       onRefresh && onRefresh();
//     } catch (err) {
//       console.error("Add project error:", err);
//       alert("❌ Failed to add project");
//     }
//   };

//   return (
//     <>
//       <nav className="navbar">
//         <div className="navbar-left">
//           <span className="logo-text">PM Tool</span>
//         </div>

//         <div className="navbar-center">
//           {/* Dashboard */}
//           <button
//             className={`nav-tab ${activeTab === "dashboard" ? "active" : ""}`}
//             onClick={() => handleNavClick("dashboard", "/")}
//           >
//             <LayoutDashboard size={16} /> Dashboard
//           </button>

//           {/* Project List */}
//           <button
//             className={`nav-tab ${activeTab === "projects" ? "active" : ""}`}
//             onClick={() => handleNavClick("projects", "/projects")}
//           >
//             <Briefcase size={16} /> Projects
//           </button>

//           {/* Active Projects */}
//           <button
//             className={`nav-tab ${
//               activeTab === "active-projects" ? "active" : ""
//             }`}
//             onClick={() => handleNavClick("active-projects", "/active-projects")}
//           >
//             <Briefcase size={16} /> Active Projects
//           </button>

//           {/* DPR */}
//           <button
//             className={`nav-tab ${activeTab === "dpr" ? "active" : ""}`}
//             onClick={() => handleNavClick("dpr", "/dpr")}
//           >
//             <ClipboardList size={16} /> DPR
//           </button>

//           {/* Employee */}
//           <button
//             className={`nav-tab ${activeTab === "employee" ? "active" : ""}`}
//             onClick={() => handleNavClick("employee", "/employee")}
//           >
//             <Users size={16} /> Employee Management
//           </button>
//         </div>
//       </nav>

//       {/* Toolbar visible only on Projects pages */}
//       {(activeTab === "projects" || activeTab === "active-projects") && (
//         <div className="project-toolbar">
//           <button className="toolbar-btn" onClick={() => setShowAddModal(true)}>
//             <Plus size={14} /> Add
//           </button>

//           <button className="toolbar-btn" onClick={onRefresh}>
//             <RefreshCcw size={14} /> Refresh
//           </button>

//           <div className="search-box">
//             <Search size={14} />
//             <input
//               type="text"
//               placeholder="Search projects..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>
//       )}

//       {/* Add Project Modal */}
//       {showAddModal && (
//         <AddProjectModal
//           onClose={() => setShowAddModal(false)}
//           onSave={handleAddProject}
//         />
//       )}
//     </>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  ClipboardList,
  Users,
  Mail,
  Twitter,
  Linkedin,
  Github,
  Menu,
  X
} from "lucide-react";

import "./Navbar.css";

const Navbar = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith("/projects")) setActiveTab("projects");
    else if (location.pathname.startsWith("/active-projects"))
      setActiveTab("activeprojects");
    else if (location.pathname.startsWith("/dpr")) setActiveTab("dpr");
    else if (location.pathname.startsWith("/employee")) setActiveTab("employee");
    else setActiveTab("dashboard");
  }, [location]);

  const handleNavClick = (tab, path) => {
    setActiveTab(tab);
    navigate(path);
    setMobileMenuOpen(false); // close mobile menu on click
  };

  return (
    <header>
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/" className="logo">
            PM Tool
          </Link>
        </div>

        <div className={`navbar-center ${mobileMenuOpen ? "open" : ""}`}>
          <button
            className={`nav-tab ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => handleNavClick("dashboard", "/")}
          >
            <LayoutDashboard size={16} /> Dashboard
          </button>

          <button
            className={`nav-tab ${activeTab === "activeprojects" ? "active" : ""}`}
            onClick={() => handleNavClick("activeprojects", "/active-projects")}
          >
            <Briefcase size={16} /> Active Projects
          </button>

          <button
            className={`nav-tab ${activeTab === "dpr" ? "active" : ""}`}
            onClick={() => handleNavClick("dpr", "/dpr")}
          >
            <ClipboardList size={16} /> DPR
          </button>

          <button
            className={`nav-tab ${activeTab === "employee" ? "active" : ""}`}
            onClick={() => handleNavClick("employee", "/employee")}
          >
            <Users size={16} /> Employees
          </button>
        </div>

        <div className="navbar-right">
          <div className="social-icons">
            <a href="mailto:info@pmtool.com" target="_blank" rel="noopener noreferrer">
              <Mail size={16} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <Twitter size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Linkedin size={16} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github size={16} />
            </a>
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
