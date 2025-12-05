import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";

import Navbar from "./components/Navbar";
import ProjectList from "./components/ProjectList";
import ProjectsPage from "./components/ProjectsPage";
import DashboardPage from "./Pages/DashboardPage";
import BeneficiationPage from "./Pages/BeneficiationPage";
import DPRPages from "./Pages/DPRPages";
import EmployeeManagement from "./Pages/EmployeeManagement";
import EmployeesPage from "./components/EmployeesPage";
import TasksPage from "./components/TasksPage";
import JobsPage from "./components/JobsPage";
import RevenuePage from "./components/RevenuePage";

const API = "http://localhost:5000/api/projects";

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setProjects(res.data || []);
      localStorage.setItem("projects", JSON.stringify(res.data || []));
    } catch (err) {
      console.warn("API failed, loading localStorage instead.", err);
      const saved = localStorage.getItem("projects");
      if (saved) setProjects(JSON.parse(saved));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Create (called by AddProjectModal via Navbar)
  const addProject = async (payload) => {
    const res = await axios.post(API, payload);
    const updated = [res.data, ...projects];
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
    return res.data;
  };

  // Update (edit)
  const updateProject = async (id, payload) => {
    const res = await axios.put(`${API}/${id}`, payload);
    const updatedProj = res.data;
    const updated = projects.map((p) => (p.id === id ? updatedProj : p));
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
    return updatedProj;
  };

  // Delete
  const deleteProject = async (id) => {
    await axios.delete(`${API}/${id}`);
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
    return { id };
  };

  const refreshProjects = () => fetchProjects();

  return (
    <Router>
      <Navbar onAdd={addProject} onRefresh={refreshProjects} />
      <div style={{ padding: 12 }}>
        <Routes>
          <Route path="/" element={<DashboardPage projects={projects} loading={loading} />} />
          <Route path="/projects" element={<ProjectList projects={projects} onDelete={deleteProject} onUpdate={updateProject} onOpen={(id) => { /* handled in component via Link */ }} />} />
          <Route path="/active-projects" element={<ProjectsPage projects={projects} />} />
          <Route path="/beneficiation/:projectId" element={<BeneficiationPage projects={projects} />} />
          <Route path="/dpr" element={<DPRPages />} />
          <Route path="/employee" element={<EmployeeManagement />} />
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/revenue" element={<RevenuePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
