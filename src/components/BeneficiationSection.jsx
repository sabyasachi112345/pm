import React, { useState } from "react";
import QuoteDetails from "./QuoteDetails";
import WorkOrderPage from "./WorkOrderPage";
import "./BeneficiationSection.css";

const BeneficiationSection = ({ project }) => {
  const [activeTab, setActiveTab] = useState("execution");
  const [commercialView, setCommercialView] = useState(null);

  return (
    <div className="beneficiation-card">
      {/* Header */}
      <div className="beneficiation-header">
        <h4>{project?.name || "Beneficiation"}</h4>
        <div className="project-meta">
          <span>Status: {project?.status}</span>
          <span>Client: {project?.client}</span>
          <span>Manager: {project?.manager || "—"}</span>
          <span>Location: {project?.location}</span>
          <span>
            Value: ₹{project?.value?.toLocaleString("en-IN") || "0"}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-row">
        <button
          className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("execution");
            setCommercialView(null);
          }}
        >
          Execution
        </button>
        <button
          className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("commercial");
            setCommercialView(null);
          }}
        >
          Commercial
        </button>
      </div>

      {/* Execution Section */}
      {activeTab === "execution" && (
        <div className="execution-form">
          <div className="form-grid">
            <div className="form-field">
              <label>Status</label>
              <select defaultValue={project?.status || "Ongoing"}>
                <option>Ongoing</option>
                <option>Under Review</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="form-field">
              <label>Quote Step</label>
              <input placeholder="Quote Step" />
            </div>

            <div className="form-field">
              <label>Client</label>
              <input defaultValue={project?.client || ""} />
            </div>

            <div className="form-field">
              <label>Manager</label>
              <input defaultValue={project?.manager || ""} />
            </div>

            <div className="form-field">
              <label>Location</label>
              <input defaultValue={project?.location || ""} />
            </div>

            <div className="form-field">
              <label>Value</label>
              <input defaultValue={project?.value || ""} />
            </div>
          </div>

          <div className="evm-box">
            <strong>EVM</strong>
            <div className="evm-stats">
              PV: 0 | EV: 0 | AC: 0 | CPI: — | SPI: —
            </div>
            <button
              className="small-btn"
              onClick={() => alert("Recalculate clicked")}
            >
              Recalc
            </button>
          </div>
        </div>
      )}

      {/* Commercial Section */}
      {activeTab === "commercial" && (
        <div className="commercial-area">
          <div className="commercial-buttons">
            <button
              className={`action-btn ${
                commercialView === "quotes" ? "selected" : ""
              }`}
              onClick={() => setCommercialView("quotes")}
            >
              Quotes
            </button>

            <button
              className={`action-btn ${
                commercialView === "workorder" ? "selected" : ""
              }`}
              onClick={() => setCommercialView("workorder")}
            >
              Work Orders
            </button>

            <button
              className={`action-btn ${
                commercialView === "ratracker" ? "selected" : ""
              }`}
              onClick={() => setCommercialView("ratracker")}
            >
              RA Tracker
            </button>
          </div>

          <div className="commercial-content">
            {!commercialView && (
              <div className="hint-text">
                Select a section (Quotes, Work Orders, RA Tracker) to view
                details.
              </div>
            )}

            {commercialView === "quotes" && (
              <div className="quote-section">
                <QuoteDetails project={project} />
              </div>
            )}

            {commercialView === "workorder" && <WorkOrderPage />}

            {commercialView === "ratracker" && (
              <div className="document-card">
                <h4>RA Tracker</h4>
                <p>Monitor bills, invoices, and progress records here.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BeneficiationSection;
