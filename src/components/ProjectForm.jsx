// src/components/ProjectForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProjects, saveProjects } from "../utils/storage";
import "./ProjectForm.css";

const ProjectForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    status: "Pending",
    image: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const projects = getProjects();
    const newProject = { ...formData, id: Date.now() };
    const updated = [...projects, newProject];
    saveProjects(updated);
    navigate("/projects"); // redirect after save
  };

  return (
    <div className="form-container">
      <h3>Add New Project</h3>
      <form onSubmit={handleSubmit} className="project-form">
        <label>
          Project Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Status:
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>

        <label>
          Image URL:
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </label>

        <button type="submit" className="save-btn">
          Save Project
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;
