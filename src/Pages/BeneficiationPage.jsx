// // // // import React, { useState } from "react";
// // // // import QuoteDetails from "../components/QuoteDetails";
// // // // import WorkOrderPage from "../components/WorkOrderPage";

// // // // import "../Pages/BeneficiationPage.css";

// // // // const BeneficiationPage = ({ project }) => {
// // // //   const [activeTab, setActiveTab] = useState("execution");
// // // //   const [commercialView, setCommercialView] = useState(null);

// // // //   return (
// // // //     <div className="beneficiation-card">
// // // //       {/* Header */}
// // // //       <div className="beneficiation-header">
// // // //         <h4>{project?.name || "Beneficiation"}</h4>
// // // //         <div className="project-meta">
// // // //           <span>Status: {project?.status}</span>
// // // //           <span>Client: {project?.client}</span>
// // // //           <span>Manager: {project?.manager || "—"}</span>
// // // //           <span>Location: {project?.location}</span>
// // // //           <span>
// // // //             Value: ₹{project?.value?.toLocaleString("en-IN") || "0"}
// // // //           </span>
// // // //         </div>
// // // //       </div>

// // // //       {/* Tabs */}
// // // //       <div className="tab-row">
// // // //         <button
// // // //           className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
// // // //           onClick={() => {
// // // //             setActiveTab("execution");
// // // //             setCommercialView(null);
// // // //           }}
// // // //         >
// // // //           Execution
// // // //         </button>
// // // //         <button
// // // //           className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
// // // //           onClick={() => {
// // // //             setActiveTab("commercial");
// // // //             setCommercialView(null);
// // // //           }}
// // // //         >
// // // //           Commercial
// // // //         </button>
// // // //       </div>

// // // //       {/* Execution Section */}
// // // //       {activeTab === "execution" && (
// // // //         <div className="execution-form">
// // // //           <div className="form-grid">
// // // //             <div className="form-field">
// // // //               <label>Status</label>
// // // //               <select defaultValue={project?.status || "Ongoing"}>
// // // //                 <option>Ongoing</option>
// // // //                 <option>Under Review</option>
// // // //                 <option>Completed</option>
// // // //               </select>
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Quote Step</label>
// // // //               <input placeholder="Quote Step" />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Client</label>
// // // //               <input defaultValue={project?.client || ""} />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Manager</label>
// // // //               <input defaultValue={project?.manager || ""} />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Location</label>
// // // //               <input defaultValue={project?.location || ""} />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Value</label>
// // // //               <input defaultValue={project?.value || ""} />
// // // //             </div>
// // // //             <div className="form-field">
// // // //               <label>save</label>
// // // //               <input defaultValue={project?.save || ""} />

// // // //               <div className="form-field">
// // // //               <label>pdf</label>
// // // //               <input defaultValue={project?.pdf || ""} />
// // // //             </div>
// // // //             </div>
// // // //           </div>

// // // //           <div className="evm-box">
// // // //             <strong>EVM</strong>
// // // //             <div className="evm-stats">
// // // //               PV: 0 | EV: 0 | AC: 0 | CPI: — | SPI: —
// // // //             </div>
// // // //             <button
// // // //               className="small-btn"
// // // //               onClick={() => alert("Recalculate clicked")}
// // // //             >
// // // //               Recalc
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Commercial Section */}
// // // //       {activeTab === "commercial" && (
// // // //         <div className="commercial-area">
// // // //           <div className="commercial-buttons">
// // // //             <button
// // // //               className={`action-btn ${
// // // //                 commercialView === "quotes" ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => setCommercialView("quotes")}
// // // //             >
// // // //               Quotes
// // // //             </button>

// // // //             <button
// // // //               className={`action-btn ${
// // // //                 commercialView === "workorder" ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => setCommercialView("workorder")}
// // // //             >
// // // //               Work Orders
// // // //             </button>

// // // //             <button
// // // //               className={`action-btn ${
// // // //                 commercialView === "ratracker" ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => setCommercialView("ratracker")}
// // // //             >
// // // //               RA Tracker
// // // //             </button>
// // // //           </div>

// // // //           <div className="commercial-content">
// // // //             {!commercialView && (
// // // //               <div className="hint-text">
// // // //                 Select a section (Quotes, Work Orders, RA Tracker) to view
// // // //                 details.
// // // //               </div>
// // // //             )}

// // // //             {commercialView === "quotes" && (
// // // //               <div className="quote-section">
// // // //                 <QuoteDetails project={project} />
// // // //               </div>
// // // //             )}

// // // //             {commercialView === "workorder" && <WorkOrderPage />}

// // // //             {commercialView === "ratracker" && (
// // // //               <div className="document-card">
// // // //                 <h4>RA Tracker</h4>
// // // //                 <p>Monitor bills, invoices, and progress records here.</p>
// // // //               </div>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default BeneficiationPage;


// // // // import React, { useState, useRef } from "react";
// // // // import jsPDF from "jspdf";
// // // // import QuoteDetails from "../components/QuoteDetails";
// // // // import WorkOrderPage from "../components/WorkOrderPage";
// // // // import "../Pages/BeneficiationPage.css";

// // // // const BeneficiationPage = ({ project }) => {
// // // //   const [activeTab, setActiveTab] = useState("execution");
// // // //   const [commercialView, setCommercialView] = useState(null);

// // // //   const [formData, setFormData] = useState({
// // // //     status: project?.status || "Ongoing",
// // // //     quoteStep: project?.quoteStep || "",
// // // //     client: project?.client || "",
// // // //     manager: project?.manager || "",
// // // //     location: project?.location || "",
// // // //     value: project?.value || "",
// // // //   });

// // // //   const pdfRef = useRef();

// // // //   // handle input changes
// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // // //   };

// // // //   // Save form data
// // // //   const handleSave = () => {
// // // //     localStorage.setItem("beneficiationForm", JSON.stringify(formData));
// // // //     alert("✅ Data saved successfully!");
// // // //   };

// // // //   // Generate PDF
// // // //   const handleDownloadPDF = () => {
// // // //     const savedData =
// // // //       JSON.parse(localStorage.getItem("beneficiationForm")) || formData;

// // // //     const doc = new jsPDF("p", "pt", "a4");
// // // //     doc.setFont("helvetica", "bold");
// // // //     doc.setFontSize(16);
// // // //     doc.text("Beneficiation Project Details", 40, 50);

// // // //     doc.setFont("helvetica", "normal");
// // // //     doc.setFontSize(12);

// // // //     const lines = [
// // // //       `Status: ${savedData.status}`,
// // // //       `Quote Step: ${savedData.quoteStep}`,
// // // //       `Client: ${savedData.client}`,
// // // //       `Manager: ${savedData.manager}`,
// // // //       `Location: ${savedData.location}`,
// // // //       `Value: ₹${savedData.value}`,
// // // //     ];

// // // //     lines.forEach((line, i) => doc.text(line, 40, 90 + i * 25));

// // // //     doc.save("Beneficiation_Details.pdf");
// // // //   };

// // // //   return (
// // // //     <div className="beneficiation-card" ref={pdfRef}>
// // // //       {/* Header */}
// // // //       <div className="beneficiation-header">
// // // //         <h4>{project?.name || "Beneficiation Project"}</h4>
// // // //         <div className="project-meta">
// // // //           <span>Status: {project?.status}</span>
// // // //           <span>Client: {project?.client}</span>
// // // //           <span>Manager: {project?.manager || "—"}</span>
// // // //           <span>Location: {project?.location}</span>
// // // //           <span>Value: ₹{project?.value?.toLocaleString("en-IN") || "0"}</span>
// // // //         </div>
// // // //       </div>

// // // //       {/* Tabs */}
// // // //       <div className="tab-row">
// // // //         <button
// // // //           className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
// // // //           onClick={() => {
// // // //             setActiveTab("execution");
// // // //             setCommercialView(null);
// // // //           }}
// // // //         >
// // // //           Execution
// // // //         </button>
// // // //         <button
// // // //           className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
// // // //           onClick={() => {
// // // //             setActiveTab("commercial");
// // // //             setCommercialView(null);
// // // //           }}
// // // //         >
// // // //           Commercial
// // // //         </button>
// // // //       </div>

// // // //       {/* Execution Section */}
// // // //       {activeTab === "execution" && (
// // // //         <div className="execution-form">
// // // //           <div className="form-grid">
// // // //             <div className="form-field">
// // // //               <label>Status</label>
// // // //               <select
// // // //                 name="status"
// // // //                 value={formData.status}
// // // //                 onChange={handleChange}
// // // //               >
// // // //                 <option>Ongoing</option>
// // // //                 <option>Under Review</option>
// // // //                 <option>Completed</option>
// // // //               </select>
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Quote Step</label>
// // // //               <input
// // // //                 name="quoteStep"
// // // //                 value={formData.quoteStep}
// // // //                 onChange={handleChange}
// // // //                 placeholder="Quote Step"
// // // //               />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Client</label>
// // // //               <input
// // // //                 name="client"
// // // //                 value={formData.client}
// // // //                 onChange={handleChange}
// // // //               />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Manager</label>
// // // //               <input
// // // //                 name="manager"
// // // //                 value={formData.manager}
// // // //                 onChange={handleChange}
// // // //               />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Location</label>
// // // //               <input
// // // //                 name="location"
// // // //                 value={formData.location}
// // // //                 onChange={handleChange}
// // // //               />
// // // //             </div>

// // // //             <div className="form-field">
// // // //               <label>Value (₹)</label>
// // // //               <input
// // // //                 name="value"
// // // //                 type="number"
// // // //                 value={formData.value}
// // // //                 onChange={handleChange}
// // // //               />
// // // //             </div>
// // // //           </div>

// // // //           {/* Buttons below form */}
// // // //           <div className="action-buttons">
// // // //             <button className="save-btn" onClick={handleSave}>
// // // //               💾 Save
// // // //             </button>
// // // //             <button className="pdf-btn" onClick={handleDownloadPDF}>
// // // //               📄 Download PDF
// // // //             </button>
// // // //           </div>

// // // //           <div className="evm-box">
// // // //             <strong>EVM</strong>
// // // //             <div className="evm-stats">PV: 0 | EV: 0 | AC: 0 | CPI: — | SPI: —</div>
// // // //             <button
// // // //               className="small-btn"
// // // //               onClick={() => alert("Recalculate clicked")}
// // // //             >
// // // //               Recalc
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Commercial Section */}
// // // //       {activeTab === "commercial" && (
// // // //         <div className="commercial-area">
// // // //           <div className="commercial-buttons">
// // // //             <button
// // // //               className={`action-btn ${
// // // //                 commercialView === "quotes" ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => setCommercialView("quotes")}
// // // //             >
// // // //               Quotes
// // // //             </button>

// // // //             <button
// // // //               className={`action-btn ${
// // // //                 commercialView === "workorder" ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => setCommercialView("workorder")}
// // // //             >
// // // //               Work Orders
// // // //             </button>

// // // //             <button
// // // //               className={`action-btn ${
// // // //                 commercialView === "ratracker" ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => setCommercialView("ratracker")}
// // // //             >
// // // //               RA Tracker
// // // //             </button>
// // // //           </div>

// // // //           <div className="commercial-content">
// // // //             {!commercialView && (
// // // //               <div className="hint-text">
// // // //                 Select a section (Quotes, Work Orders, RA Tracker) to view
// // // //                 details.
// // // //               </div>
// // // //             )}

// // // //             {commercialView === "quotes" && (
// // // //               <div className="quote-section">
// // // //                 <QuoteDetails project={project} />
// // // //               </div>
// // // //             )}

// // // //             {commercialView === "workorder" && <WorkOrderPage />}

// // // //             {commercialView === "ratracker" && (
// // // //               <div className="document-card">
// // // //                 <h4>RA Tracker</h4>
// // // //                 <p>Monitor bills, invoices, and progress records here.</p>
// // // //               </div>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default BeneficiationPage;





// // // import React, { useState } from "react";
// // // import QuoteDetails from "../components/QuoteDetails";
// // // import WorkOrderPage from "../components/WorkOrderPage";
// // // import "../Pages/BeneficiationPage.css";

// // // const BeneficiationSection = ({ project }) => {
// // //   const [activeTab, setActiveTab] = useState("execution");
// // //   const [commercialView, setCommercialView] = useState(null);

// // //   return (
// // //     <div className="beneficiation-card">
// // //       {/* Header */}
// // //       <div className="beneficiation-header">
// // //         <h4>{project?.name || "Beneficiation"}</h4>
// // //         <div className="project-meta">
// // //           <span>Status: {project?.status}</span>
// // //           <span>Client: {project?.client}</span>
// // //           <span>Manager: {project?.manager || "—"}</span>
// // //           <span>Location: {project?.location}</span>
// // //           <span>
// // //             Value: ₹{project?.value?.toLocaleString("en-IN") || "0"}
// // //           </span>
// // //         </div>
// // //       </div>

// // //       {/* Tabs */}
// // //       <div className="tab-row">
// // //         <button
// // //           className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
// // //           onClick={() => {
// // //             setActiveTab("execution");
// // //             setCommercialView(null);
// // //           }}
// // //         >
// // //           Execution
// // //         </button>
// // //         <button
// // //           className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
// // //           onClick={() => {
// // //             setActiveTab("commercial");
// // //             setCommercialView(null);
// // //           }}
// // //         >
// // //           Commercial
// // //         </button>
// // //       </div>

// // //       {/* Execution Section */}
// // //       {activeTab === "execution" && (
// // //         <div className="execution-form">
// // //           <div className="form-grid">
// // //             <div className="form-field">
// // //               <label>Status</label>
// // //               <select defaultValue={project?.status || "Ongoing"}>
// // //                 <option>Ongoing</option>
// // //                 <option>Under Review</option>
// // //                 <option>Completed</option>
// // //               </select>
// // //             </div>

// // //             <div className="form-field">
// // //               <label>Quote Step</label>
// // //               <input placeholder="Quote Step" />
// // //             </div>

// // //             <div className="form-field">
// // //               <label>Client</label>
// // //               <input defaultValue={project?.client || ""} />
// // //             </div>

// // //             <div className="form-field">
// // //               <label>Manager</label>
// // //               <input defaultValue={project?.manager || ""} />
// // //             </div>

// // //             <div className="form-field">
// // //               <label>Location</label>
// // //               <input defaultValue={project?.location || ""} />
// // //             </div>

// // //             <div className="form-field">
// // //               <label>Value</label>
// // //               <input defaultValue={project?.value || ""} />
// // //             </div>
// // //           </div>

// // //           <div className="evm-box">
// // //             <strong>EVM</strong>
// // //             <div className="evm-stats">
// // //               PV: 0 | EV: 0 | AC: 0 | CPI: — | SPI: —
// // //             </div>
// // //             <button
// // //               className="small-btn"
// // //               onClick={() => alert("Recalculate clicked")}
// // //             >
// // //               Recalc
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Commercial Section */}
// // //       {activeTab === "commercial" && (
// // //         <div className="commercial-area">
// // //           <div className="commercial-buttons">
// // //             <button
// // //               className={`action-btn ${
// // //                 commercialView === "quotes" ? "selected" : ""
// // //               }`}
// // //               onClick={() => setCommercialView("quotes")}
// // //             >
// // //               Quotes
// // //             </button>

// // //             <button
// // //               className={`action-btn ${
// // //                 commercialView === "workorder" ? "selected" : ""
// // //               }`}
// // //               onClick={() => setCommercialView("workorder")}
// // //             >
// // //               Work Orders
// // //             </button>

// // //             <button
// // //               className={`action-btn ${
// // //                 commercialView === "ratracker" ? "selected" : ""
// // //               }`}
// // //               onClick={() => setCommercialView("ratracker")}
// // //             >
// // //               RA Tracker
// // //             </button>
// // //           </div>

// // //           <div className="commercial-content">
// // //             {!commercialView && (
// // //               <div className="hint-text">
// // //                 Select a section (Quotes, Work Orders, RA Tracker) to view
// // //                 details.
// // //               </div>
// // //             )}

// // //             {commercialView === "quotes" && (
// // //               <div className="quote-section">
// // //                 <QuoteDetails project={project} />
// // //               </div>
// // //             )}

// // //             {commercialView === "workorder" && <WorkOrderPage />}

// // //             {commercialView === "ratracker" && (
// // //               <div className="document-card">
// // //                 <h4>RA Tracker</h4>
// // //                 <p>Monitor bills, invoices, and progress records here.</p>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default BeneficiationSection;


// // import React, { useState, useRef } from "react";
// // import jsPDF from "jspdf";
// // import html2canvas from "html2canvas";
// // import QuoteDetails from "../components/QuoteDetails";
// // import WorkOrderPage from "../components/WorkOrderPage";
// // import "../Pages/BeneficiationPage.css";

// // const BeneficiationSection = ({ project }) => {
// //   const [activeTab, setActiveTab] = useState("execution");
// //   const [commercialView, setCommercialView] = useState(null);
// //   const [saveMessage, setSaveMessage] = useState("");
// //   const executionRef = useRef();

// //   // ✅ Handle PDF Download
// //   const handleDownloadPDF = async () => {
// //     const input = executionRef.current;
// //     if (!input) return;

// //     const canvas = await html2canvas(input, { scale: 2 });
// //     const imgData = canvas.toDataURL("image/png");

// //     const pdf = new jsPDF("p", "mm", "a4");
// //     const pdfWidth = pdf.internal.pageSize.getWidth();
// //     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
// //     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
// //     pdf.save(`${project?.name || "Beneficiation"}_Execution.pdf`);
// //   };

// //   // ✅ Handle Save Logic
// //   const handleSave = () => {
// //     setSaveMessage("Execution details saved successfully!");
// //     setTimeout(() => setSaveMessage(""), 3000);
// //   };

// //   return (
// //     <div className="beneficiation-card">
// //       {/* Header */}
// //       <div className="beneficiation-header">
// //         <h4>{project?.name || "Beneficiation"}</h4>
// //         <div className="project-meta">
// //           <span>Status: {project?.status}</span>
// //           <span>Client: {project?.client}</span>
// //           <span>Manager: {project?.manager || "—"}</span>
// //           <span>Location: {project?.location}</span>
// //           <span>
// //             Value: ₹{project?.value?.toLocaleString("en-IN") || "0"}
// //           </span>
// //         </div>
// //       </div>

// //       {/* Tabs */}
// //       <div className="tab-row">
// //         <button
// //           className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
// //           onClick={() => {
// //             setActiveTab("execution");
// //             setCommercialView(null);
// //           }}
// //         >
// //           Execution
// //         </button>
// //         <button
// //           className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
// //           onClick={() => {
// //             setActiveTab("commercial");
// //             setCommercialView(null);
// //           }}
// //         >
// //           Commercial
// //         </button>
// //       </div>

// //       {/* Execution Section */}
// //       {activeTab === "execution" && (
// //         <div className="execution-form-wrapper">
// //           {/* Toolbar */}
// //           <div className="toolbar">
// //             <button onClick={handleSave} className="save-btn">
// //               💾 Save
// //             </button>
// //             <button onClick={handleDownloadPDF} className="pdf-btn">
// //               📄 Download PDF
// //             </button>
// //           </div>

// //           {saveMessage && <div className="save-message">{saveMessage}</div>}

// //           {/* Execution Form */}
// //           <div ref={executionRef} className="execution-form">
// //             <div className="form-grid">
// //               <div className="form-field">
// //                 <label>Status</label>
// //                 <select defaultValue={project?.status || "Ongoing"}>
// //                   <option>Ongoing</option>
// //                   <option>Under Review</option>
// //                   <option>Completed</option>
// //                 </select>
// //               </div>

// //               <div className="form-field">
// //                 <label>Quote Step</label>
// //                 <input placeholder="Quote Step" />
// //               </div>

// //               <div className="form-field">
// //                 <label>Client</label>
// //                 <input defaultValue={project?.client || ""} />
// //               </div>

// //               <div className="form-field">
// //                 <label>Manager</label>
// //                 <input defaultValue={project?.manager || ""} />
// //               </div>

// //               <div className="form-field">
// //                 <label>Location</label>
// //                 <input defaultValue={project?.location || ""} />
// //               </div>

// //               <div className="form-field">
// //                 <label>Value</label>
// //                 <input defaultValue={project?.value || ""} />
// //               </div>
// //             </div>

// //             {/* EVM Box */}
// //             <div className="evm-box">
// //               <strong>EVM</strong>
// //               <div className="evm-stats">
// //                 PV: 0 | EV: 0 | AC: 0 | CPI: — | SPI: —
// //               </div>
// //               <button
// //                 className="small-btn"
// //                 onClick={() => alert("Recalculate clicked")}
// //               >
// //                 Recalc
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Commercial Section */}
// //       {activeTab === "commercial" && (
// //         <div className="commercial-area">
// //           <div className="commercial-buttons">
// //             <button
// //               className={`action-btn ${
// //                 commercialView === "quotes" ? "selected" : ""
// //               }`}
// //               onClick={() => setCommercialView("quotes")}
// //             >
// //               Quotes
// //             </button>

// //             <button
// //               className={`action-btn ${
// //                 commercialView === "workorder" ? "selected" : ""
// //               }`}
// //               onClick={() => setCommercialView("workorder")}
// //             >
// //               Work Orders
// //             </button>

// //             <button
// //               className={`action-btn ${
// //                 commercialView === "ratracker" ? "selected" : ""
// //               }`}
// //               onClick={() => setCommercialView("ratracker")}
// //             >
// //               RA Tracker
// //             </button>
// //           </div>

// //           <div className="commercial-content">
// //             {!commercialView && (
// //               <div className="hint-text">
// //                 Select a section (Quotes, Work Orders, RA Tracker) to view
// //                 details.
// //               </div>
// //             )}

// //             {commercialView === "quotes" && (
// //               <div className="quote-section">
// //                 <QuoteDetails project={project} />
// //               </div>
// //             )}

// //             {commercialView === "workorder" && <WorkOrderPage />}

// //             {commercialView === "ratracker" && (
// //               <div className="document-card">
// //                 <h4>RA Tracker</h4>
// //                 <p>Monitor bills, invoices, and progress records here.</p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default BeneficiationSection;





// // src/pages/BeneficiationSection.jsx
// import React, { useEffect, useRef, useState } from "react";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";
// import axios from "axios";
// import QuoteDetails from "../components/QuoteDetails";
// import WorkOrderPage from "../components/WorkOrderPage";
// import "../Pages/BeneficiationPage.css";

// const BeneficiationSection = ({ project }) => {
//   const [activeTab, setActiveTab] = useState("execution");
//   const [commercialView, setCommercialView] = useState(null);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [executions, setExecutions] = useState([]);
//   const executionRef = useRef();

//   // form data state
//   const [formData, setFormData] = useState({
//     projectName: project?.name || "",
//     status: project?.status || "Ongoing",
//     quoteStep: "",
//     client: project?.client || "",
//     manager: project?.manager || "",
//     location: project?.location || "",
//     value: project?.value || "",
//   });

//   // Fetch all saved executions
//   useEffect(() => {
//     fetchExecutions();
//   }, []);

//   const fetchExecutions = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/execution");
//       setExecutions(res.data);
//     } catch (err) {
//       console.error("Error fetching executions:", err);
//     }
//   };

//   // Save to database
//   const handleSave = async () => {
//     if (!formData.projectName) {
//       setSaveMessage("⚠️ Project name missing");
//       setTimeout(() => setSaveMessage(""), 3000);
//       return;
//     }

//     setSaving(true);

//     const payload = {
//       projectName: formData.projectName,
//       status: formData.status,
//       quoteStep: formData.quoteStep,
//       client: formData.client,
//       manager: formData.manager,
//       location: formData.location,
//       value: Number(formData.value || 0),
//     };

//     try {
//       await axios.post("http://localhost:5000/api/execution", payload);
//       setSaveMessage("✅ Saved Successfully!");
//       await fetchExecutions(); // refresh table
//     } catch (e) {
//       console.error("Error saving execution:", e);
//       setSaveMessage("❌ Save failed");
//     } finally {
//       setSaving(false);
//       setTimeout(() => setSaveMessage(""), 3000);
//     }
//   };

//   // PDF download
//   const handleDownloadPDF = async () => {
//     const input = executionRef.current;
//     if (!input) return;

//     const canvas = await html2canvas(input, { scale: 2 });
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF("p", "mm", "a4");
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save(`${formData.projectName || "Beneficiation"}_Execution.pdf`);
//   };

//   return (
//     <div className="beneficiation-card">
//       {/* Header */}
//       <div className="beneficiation-header">
//         <h4>{formData.projectName || "Beneficiation"}</h4>
//         <div className="project-meta">
//           <span>Status: {formData.status}</span>
//           <span>Client: {formData.client || "—"}</span>
//           <span>Manager: {formData.manager || "—"}</span>
//           <span>Location: {formData.location || "—"}</span>
//           <span>Value: ₹{formData.value || "0"}</span>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="tab-row">
//         <button
//           className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
//           onClick={() => {
//             setActiveTab("execution");
//             setCommercialView(null);
//           }}
//         >
//           Execution
//         </button>
//         <button
//           className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
//           onClick={() => {
//             setActiveTab("commercial");
//             setCommercialView(null);
//           }}
//         >
//           Commercial
//         </button>
//       </div>

//       {/* EXECUTION SECTION */}
//       {activeTab === "execution" && (
//         <div className="execution-form-wrapper">
//           <div className="toolbar">
//             <button onClick={handleSave} className="save-btn" disabled={saving}>
//               💾 {saving ? "Saving..." : "Save"}
//             </button>
//             <button onClick={handleDownloadPDF} className="pdf-btn">
//               📄 Download PDF
//             </button>
//           </div>

//           {saveMessage && <div className="save-message">{saveMessage}</div>}

//           <div ref={executionRef} className="execution-form">
//             <div className="form-grid">
//               <div className="form-field">
//                 <label>Project Name</label>
//                 <input
//                   value={formData.projectName}
//                   onChange={(e) =>
//                     setFormData({ ...formData, projectName: e.target.value })
//                   }
//                   placeholder="Enter Project Name"
//                   required
//                 />
//               </div>

//               <div className="form-field">
//                 <label>Status</label>
//                 <select
//                   value={formData.status}
//                   onChange={(e) =>
//                     setFormData({ ...formData, status: e.target.value })
//                   }
//                 >
//                   <option>Ongoing</option>
//                   <option>Under Review</option>
//                   <option>Completed</option>
//                 </select>
//               </div>

//               <div className="form-field">
//                 <label>Quote Step</label>
//                 <input
//                   value={formData.quoteStep}
//                   onChange={(e) =>
//                     setFormData({ ...formData, quoteStep: e.target.value })
//                   }
//                   placeholder="Enter Quote Step"
//                 />
//               </div>

//               <div className="form-field">
//                 <label>Client</label>
//                 <input
//                   value={formData.client}
//                   onChange={(e) =>
//                     setFormData({ ...formData, client: e.target.value })
//                   }
//                   placeholder="Client Name"
//                 />
//               </div>

//               <div className="form-field">
//                 <label>Manager</label>
//                 <input
//                   value={formData.manager}
//                   onChange={(e) =>
//                     setFormData({ ...formData, manager: e.target.value })
//                   }
//                   placeholder="Manager Name"
//                 />
//               </div>

//               <div className="form-field">
//                 <label>Location</label>
//                 <input
//                   value={formData.location}
//                   onChange={(e) =>
//                     setFormData({ ...formData, location: e.target.value })
//                   }
//                   placeholder="Project Location"
//                 />
//               </div>

//               <div className="form-field">
//                 <label>Value</label>
//                 <input
//                   type="number"
//                   value={formData.value}
//                   onChange={(e) =>
//                     setFormData({ ...formData, value: e.target.value })
//                   }
//                   placeholder="Enter Value"
//                 />
//               </div>
//             </div>

//             <div className="evm-box">
//               <strong>EVM</strong>
//               <div className="evm-stats">
//                 PV: 0 | EV: 0 | AC: 0 | CPI: — | SPI: —
//               </div>
//               <button
//                 className="small-btn"
//                 onClick={() => alert("Recalculate clicked")}
//               >
//                 Recalc
//               </button>
//             </div>
//           </div>

//           {/* EXECUTION RECORDS TABLE */}
//           <div className="executions-table">
//             <h4>Saved Executions</h4>
//             <table>
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Project</th>
//                   <th>Status</th>
//                   <th>Quote Step</th>
//                   <th>Client</th>
//                   <th>Manager</th>
//                   <th>Location</th>
//                   <th>Value</th>
//                   <th>Created</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {executions.map((ex) => (
//                   <tr key={ex.id}>
//                     <td>{ex.id}</td>
//                     <td>{ex.projectName}</td>
//                     <td>{ex.status}</td>
//                     <td>{ex.quoteStep}</td>
//                     <td>{ex.client}</td>
//                     <td>{ex.manager}</td>
//                     <td>{ex.location}</td>
//                     <td>{ex.value}</td>
//                     <td>
//                       {ex.created_at
//                         ? new Date(ex.created_at).toLocaleString()
//                         : "—"}
//                     </td>
//                   </tr>
//                 ))}
//                 {executions.length === 0 && (
//                   <tr>
//                     <td colSpan="9">No records yet</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* COMMERCIAL SECTION */}
//       {activeTab === "commercial" && (
//         <div className="commercial-area">
//           <div className="commercial-buttons">
//             <button
//               className={`action-btn ${
//                 commercialView === "quotes" ? "selected" : ""
//               }`}
//               onClick={() => setCommercialView("quotes")}
//             >
//               Quotes
//             </button>

//             <button
//               className={`action-btn ${
//                 commercialView === "workorder" ? "selected" : ""
//               }`}
//               onClick={() => setCommercialView("workorder")}
//             >
//               Work Orders
//             </button>

//             <button
//               className={`action-btn ${
//                 commercialView === "ratracker" ? "selected" : ""
//               }`}
//               onClick={() => setCommercialView("ratracker")}
//             >
//               RA Tracker
//             </button>
//           </div>

//           <div className="commercial-content">
//             {!commercialView && (
//               <div className="hint-text">
//                 Select a section (Quotes, Work Orders, RA Tracker) to view
//                 details.
//               </div>
//             )}

//             {commercialView === "quotes" && (
//               <div className="quote-section">
//                 <QuoteDetails project={project} />
//               </div>
//             )}

//             {commercialView === "workorder" && <WorkOrderPage />}

//             {commercialView === "ratracker" && (
//               <div className="document-card">
//                 <h4>RA Tracker</h4>
//                 <p>Monitor bills, invoices, and progress records here.</p>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BeneficiationSection;





// src/pages/BeneficiationSection.jsx
import React, { useEffect, useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axios from "axios";
import QuoteDetails from "../components/QuoteDetails";
import WorkOrderPage from "../components/WorkOrderPage";
import "../Pages/BeneficiationPage.css";

const BeneficiationSection = ({ project }) => {
  const [activeTab, setActiveTab] = useState("execution");
  const [commercialView, setCommercialView] = useState(null);
  const [saveMessage, setSaveMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [executions, setExecutions] = useState([]);
  const executionRef = useRef();

  const [formData, setFormData] = useState({
    projectName: project?.projectName || "",
    status: project?.status || "Ongoing",
    quoteStep: "",
    client: project?.client || "",
    manager: project?.manager || "",
    location: project?.location || "",
    value: project?.value || "",
  });

  useEffect(() => {
    fetchExecutions();
  }, []);

  const fetchExecutions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/execution");
      setExecutions(res.data);
    } catch (err) {
      console.error("Error fetching executions:", err);
    }
  };

  const handleSave = async () => {
    if (!formData.projectName) {
      setSaveMessage("⚠️ Project name missing");
      setTimeout(() => setSaveMessage(""), 3000);
      return;
    }

    setSaving(true);

    try {
      await axios.post("http://localhost:5000/api/execution", {
        ...formData,
        value: Number(formData.value || 0),
      });
      setSaveMessage("✅ Saved Successfully!");
      await fetchExecutions();
    } catch (err) {
      console.error(err);
      setSaveMessage("❌ Save failed");
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMessage(""), 3000);
    }
  };

  const handleDownloadPDF = async () => {
    const input = executionRef.current;
    if (!input) return;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${formData.projectName || "Beneficiation"}_Execution.pdf`);
  };

  return (
    <div className="beneficiation-card">
      <div className="beneficiation-header">
        <h4>{formData.projectName || "Beneficiation"}</h4>
        <div className="project-meta">
          <span>Status: {formData.status}</span>
          <span>Client: {formData.client || "—"}</span>
          <span>Manager: {formData.manager || "—"}</span>
          <span>Location: {formData.location || "—"}</span>
          <span>Value: ₹{formData.value || "0"}</span>
        </div>
      </div>

      <div className="tab-row">
        <button
          className={`tab-btn ${activeTab === "execution" ? "active" : ""}`}
          onClick={() => { setActiveTab("execution"); setCommercialView(null); }}
        >
          Execution
        </button>
        <button
          className={`tab-btn ${activeTab === "commercial" ? "active" : ""}`}
          onClick={() => { setActiveTab("commercial"); setCommercialView(null); }}
        >
          Commercial
        </button>
      </div>

      {activeTab === "execution" && (
        <div className="execution-form-wrapper">
          <div className="toolbar">
            <button onClick={handleSave} className="save-btn" disabled={saving}>
              💾 {saving ? "Saving..." : "Save"}
            </button>
            <button onClick={handleDownloadPDF} className="pdf-btn">📄 Download PDF</button>
          </div>

          {saveMessage && <div className="save-message">{saveMessage}</div>}

          <div ref={executionRef} className="execution-form">
            <div className="form-grid">
              {/* Project Name */}
              <div className="form-field">
                <label>Project Name</label>
                <input
                  value={formData.projectName}
                  onChange={e => setFormData({ ...formData, projectName: e.target.value })}
                  placeholder="Enter Project Name"
                  required
                />
              </div>

              {/* Status */}
              <div className="form-field">
                <label>Status</label>
                <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                  <option>Ongoing</option>
                  <option>Under Review</option>
                  <option>Completed</option>
                </select>
              </div>

              {/* Quote Step */}
              <div className="form-field">
                <label>Quote Step</label>
                <input
                  value={formData.quoteStep}
                  onChange={e => setFormData({ ...formData, quoteStep: e.target.value })}
                  placeholder="Enter Quote Step"
                />
              </div>

              {/* Client */}
              <div className="form-field">
                <label>Client</label>
                <input value={formData.client} onChange={e => setFormData({ ...formData, client: e.target.value })} placeholder="Client Name" />
              </div>

              {/* Manager */}
              <div className="form-field">
                <label>Manager</label>
                <input value={formData.manager} onChange={e => setFormData({ ...formData, manager: e.target.value })} placeholder="Manager Name" />
              </div>

              {/* Location */}
              <div className="form-field">
                <label>Location</label>
                <input value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="Project Location" />
              </div>

              {/* Value */}
              <div className="form-field">
                <label>Value</label>
                <input type="number" value={formData.value} onChange={e => setFormData({ ...formData, value: e.target.value })} placeholder="Enter Value" />
              </div>
            </div>
          </div>

          {/* EXECUTION TABLE */}
          <div className="executions-table">
            <h4>Saved Executions</h4>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Quote Step</th>
                  <th>Client</th>
                  <th>Manager</th>
                  <th>Location</th>
                  <th>Value</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {executions.map(ex => (
                  <tr key={ex.id}>
                    <td>{ex.id}</td>
                    <td>{ex.projectName}</td>
                    <td>{ex.status}</td>
                    <td>{ex.quoteStep}</td>
                    <td>{ex.client}</td>
                    <td>{ex.manager}</td>
                    <td>{ex.location}</td>
                    <td>{ex.value}</td>
                    <td>{ex.created_at ? new Date(ex.created_at).toLocaleString() : "—"}</td>
                  </tr>
                ))}
                {executions.length === 0 && <tr><td colSpan="9">No records yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "commercial" && (
        <div className="commercial-area">
          <div className="commercial-buttons">
            <button className={`action-btn ${commercialView === "quotes" ? "selected" : ""}`} onClick={() => setCommercialView("quotes")}>Quotes</button>
            <button className={`action-btn ${commercialView === "workorder" ? "selected" : ""}`} onClick={() => setCommercialView("workorder")}>Work Orders</button>
            <button className={`action-btn ${commercialView === "ratracker" ? "selected" : ""}`} onClick={() => setCommercialView("ratracker")}>RA Tracker</button>
          </div>
          <div className="commercial-content">
            {!commercialView && <div className="hint-text">Select a section (Quotes, Work Orders, RA Tracker) to view details.</div>}
            {commercialView === "quotes" && <QuoteDetails project={project} />}
            {commercialView === "workorder" && <WorkOrderPage />}
            {commercialView === "ratracker" && <div className="document-card"><h4>RA Tracker</h4><p>Monitor bills, invoices, and progress records here.</p></div>}
          </div>
        </div>
      )}
    </div>
  );
};

export default BeneficiationSection;
