import React, { useState, useEffect, useRef } from "react";
import { Search, Plus } from "lucide-react";
import "./Navbar.css";

/**
 * ProjectsDropdown
 * - projects: array of { id, name, client, status }
 * - onOpenProject: callback when project clicked
 * - onCreate: open create modal
 * - onSearch: update parent search
 */

const ProjectsDropdown = ({ projects = [], onOpenProject, onCreate, onSearch }) => {
  const [localQuery, setLocalQuery] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    // route filter to parent
    const t = setTimeout(() => {
      if (onSearch) onSearch(localQuery);
    }, 200);
    return () => clearTimeout(t);
  }, [localQuery, onSearch]);

  return (
    <div className="projects-dropdown">
      <div className="projects-header">
        <div className="projects-search">
          <Search size={14} />
          <input
            placeholder="Filter projects..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
        </div>
        <button className="create-small" onClick={onCreate} title="Create Project">
          <Plus size={14} /> Create
        </button>
      </div>

      <div className="projects-list" ref={listRef}>
        {projects.length === 0 ? (
          <div className="empty">No projects found</div>
        ) : (
          projects.map((p) => (
            <div className="project-row" key={p.id} onClick={() => onOpenProject(p)}>
              <div className="proj-left">
                <div className="proj-title">{p.name}</div>
                <div className="proj-meta">{p.client || "—"} • {p.status}</div>
              </div>
              <div className="proj-id">{p.id}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectsDropdown;
