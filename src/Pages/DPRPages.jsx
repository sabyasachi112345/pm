// // // import React, { useState, useEffect, useRef } from "react";
// // // import html2canvas from "html2canvas";
// // // import jsPDF from "jspdf";
// // // import "./DPRPage.css";

// // // const LOCAL_KEY = "pmtool_dprs_v2";

// // // const DPRPage = () => {
// // //   const [dprs, setDprs] = useState([]);
// // //   const [modalOpen, setModalOpen] = useState(false);
// // //   const [editingIndex, setEditingIndex] = useState(null);
// // //   const [search, setSearch] = useState("");
// // //   const [sortOption, setSortOption] = useState("latest");
// // //   const [form, setForm] = useState({
// // //     date: new Date().toISOString().slice(0, 10),
// // //     project: "",
// // //     progress: 0,
// // //     description: "",
// // //   });
// // //   const listRef = useRef(null);
// // //   const [toast, setToast] = useState("");

// // //   useEffect(() => {
// // //     const raw = localStorage.getItem(LOCAL_KEY);
// // //     if (raw) {
// // //       try {
// // //         setDprs(JSON.parse(raw));
// // //       } catch {
// // //         setDprs([]);
// // //       }
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     localStorage.setItem(LOCAL_KEY, JSON.stringify(dprs));
// // //   }, [dprs]);

// // //   const showToast = (msg) => {
// // //     setToast(msg);
// // //     setTimeout(() => setToast(""), 2500);
// // //   };

// // //   const openAdd = () => {
// // //     setEditingIndex(null);
// // //     setForm({
// // //       date: new Date().toISOString().slice(0, 10),
// // //       project: "",
// // //       progress: 0,
// // //       description: "",
// // //     });
// // //     setModalOpen(true);
// // //   };

// // //   const openEdit = (idx) => {
// // //     const item = dprs[idx];
// // //     setEditingIndex(idx);
// // //     setForm({
// // //       date: item.date,
// // //       project: item.project,
// // //       progress: item.progress,
// // //       description: item.description,
// // //     });
// // //     setModalOpen(true);
// // //   };

// // //   const handleSave = (e) => {
// // //     e.preventDefault();
// // //     const payload = { ...form, createdAt: new Date().toISOString() };
// // //     if (editingIndex !== null) {
// // //       setDprs((prev) =>
// // //         prev.map((p, i) => (i === editingIndex ? { ...p, ...payload } : p))
// // //       );
// // //       showToast("✅ DPR updated successfully");
// // //     } else {
// // //       setDprs((prev) => [payload, ...prev]);
// // //       showToast("✅ DPR added successfully");
// // //     }
// // //     setModalOpen(false);
// // //   };

// // //   const handleDelete = (idx) => {
// // //     if (!window.confirm("Delete this DPR?")) return;
// // //     setDprs((prev) => prev.filter((_, i) => i !== idx));
// // //     showToast("🗑️ DPR deleted");
// // //   };

// // //   const exportListToPDF = async () => {
// // //     if (!listRef.current) return;
// // //     const element = listRef.current;
// // //     const canvas = await html2canvas(element, { scale: 2 });
// // //     const imgData = canvas.toDataURL("image/png");
// // //     const pdf = new jsPDF("p", "mm", "a4");
// // //     const pdfWidth = pdf.internal.pageSize.getWidth();
// // //     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
// // //     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
// // //     pdf.save("dpr-list.pdf");
// // //     showToast("📄 All DPRs exported as PDF");
// // //   };

// // //   const exportSingleToPDF = async (idx) => {
// // //     const node = document.getElementById(`dpr-card-${idx}`);
// // //     if (!node) return;
// // //     const canvas = await html2canvas(node, { scale: 2 });
// // //     const imgData = canvas.toDataURL("image/png");
// // //     const pdf = new jsPDF("p", "mm", "a4");
// // //     const pdfWidth = pdf.internal.pageSize.getWidth();
// // //     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
// // //     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
// // //     pdf.save(`dpr_${idx + 1}.pdf`);
// // //     showToast("📄 DPR exported");
// // //   };

// // //   const filteredDprs = dprs
// // //     .filter((d) =>
// // //       d.project.toLowerCase().includes(search.toLowerCase().trim())
// // //     )
// // //     .sort((a, b) => {
// // //       if (sortOption === "latest")
// // //         return new Date(b.date) - new Date(a.date);
// // //       if (sortOption === "oldest")
// // //         return new Date(a.date) - new Date(b.date);
// // //       if (sortOption === "progress")
// // //         return b.progress - a.progress;
// // //       return 0;
// // //     });

// // //   const avgProgress =
// // //     dprs.length > 0
// // //       ? Math.round(dprs.reduce((sum, d) => sum + d.progress, 0) / dprs.length)
// // //       : 0;

// // //   return (
// // //     <div className="dpr-page">
// // //       <div className="dpr-header">
// // //         <div>
// // //           <h1>Daily Progress Reports</h1>
// // //           <p className="muted">Track, edit and export DPRs for your projects.</p>
// // //         </div>
// // //         <div className="dpr-actions">
// // //           <button className="btn" onClick={openAdd}>
// // //             + Add Report
// // //           </button>
// // //           <button
// // //             className="btn outline"
// // //             onClick={() => {
// // //               if (dprs.length === 0) return alert("No DPRs to export.");
// // //               exportListToPDF();
// // //             }}
// // //           >
// // //             Export All (PDF)
// // //           </button>
// // //         </div>
// // //       </div>

// // //       <div className="dpr-toolbar">
// // //         <input
// // //           type="text"
// // //           placeholder="🔍 Search project..."
// // //           value={search}
// // //           onChange={(e) => setSearch(e.target.value)}
// // //         />
// // //         <select
// // //           value={sortOption}
// // //           onChange={(e) => setSortOption(e.target.value)}
// // //         >
// // //           <option value="latest">Sort by Latest</option>
// // //           <option value="oldest">Sort by Oldest</option>
// // //           <option value="progress">Sort by Progress</option>
// // //         </select>
// // //       </div>

// // //       <div className="dpr-summary">
// // //         <span>📄 Total Reports: {dprs.length}</span>
// // //         <span>📊 Average Progress: {avgProgress}%</span>
// // //       </div>

// // //       <div className="dpr-content" ref={listRef}>
// // //         {filteredDprs.length === 0 ? (
// // //           <div className="empty-state">
// // //             <p>
// // //               No DPRs found. Click <strong>Add Report</strong> to create one.
// // //             </p>
// // //           </div>
// // //         ) : (
// // //           <div className="dpr-grid">
// // //             {filteredDprs.map((d, idx) => (
// // //               <div className="dpr-card" key={idx} id={`dpr-card-${idx}`}>
// // //                 <div className="dpr-card-header">
// // //                   <div>
// // //                     <div className="dpr-date">
// // //                       {new Date(d.date).toLocaleDateString()}
// // //                     </div>
// // //                     <div className="dpr-project">{d.project}</div>
// // //                   </div>
// // //                   <div className="dpr-progress-num">{d.progress}%</div>
// // //                 </div>

// // //                 <div className="progress-bar">
// // //                   <div
// // //                     className="progress-fill"
// // //                     style={{ width: `${d.progress}%` }}
// // //                   />
// // //                 </div>

// // //                 <div className="dpr-desc">
// // //                   {d.description || "No description provided."}
// // //                 </div>

// // //                 <div className="dpr-meta">
// // //                   <small>
// // //                     Saved: {new Date(d.createdAt).toLocaleString()}
// // //                   </small>
// // //                 </div>

// // //                 <div className="dpr-card-actions">
// // //                   <button className="btn small" onClick={() => openEdit(idx)}>
// // //                     Edit
// // //                   </button>
// // //                   <button
// // //                     className="btn small outline"
// // //                     onClick={() => exportSingleToPDF(idx)}
// // //                   >
// // //                     Export
// // //                   </button>
// // //                   <button
// // //                     className="btn small danger"
// // //                     onClick={() => handleDelete(idx)}
// // //                   >
// // //                     Delete
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>

// // //       {modalOpen && (
// // //         <div className="modal-backdrop" onMouseDown={() => setModalOpen(false)}>
// // //           <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
// // //             <h3>{editingIndex !== null ? "Edit DPR" : "Add DPR"}</h3>
// // //             <form onSubmit={handleSave} className="dpr-form">
// // //               <label>
// // //                 Date
// // //                 <input
// // //                   type="date"
// // //                   value={form.date}
// // //                   onChange={(e) =>
// // //                     setForm((s) => ({ ...s, date: e.target.value }))
// // //                   }
// // //                   required
// // //                 />
// // //               </label>

// // //               <label>
// // //                 Project Name
// // //                 <input
// // //                   type="text"
// // //                   value={form.project}
// // //                   onChange={(e) =>
// // //                     setForm((s) => ({ ...s, project: e.target.value }))
// // //                   }
// // //                   required
// // //                 />
// // //               </label>

// // //               <label>
// // //                 Progress (%)
// // //                 <input
// // //                   type="number"
// // //                   min="0"
// // //                   max="100"
// // //                   value={form.progress}
// // //                   onChange={(e) =>
// // //                     setForm((s) => ({ ...s, progress: Number(e.target.value) }))
// // //                   }
// // //                   required
// // //                 />
// // //               </label>

// // //               <label>
// // //                 Description
// // //                 <textarea
// // //                   rows="4"
// // //                   value={form.description}
// // //                   onChange={(e) =>
// // //                     setForm((s) => ({ ...s, description: e.target.value }))
// // //                   }
// // //                   placeholder="Describe today's work, issues, and next steps..."
// // //                 />
// // //               </label>

// // //               <div className="modal-actions">
// // //                 <button
// // //                   type="button"
// // //                   className="btn outline"
// // //                   onClick={() => setModalOpen(false)}
// // //                 >
// // //                   Cancel
// // //                 </button>
// // //                 <button type="submit" className="btn">
// // //                   {editingIndex !== null ? "Save Changes" : "Add Report"}
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {toast && <div className="toast">{toast}</div>}
// // //     </div>
// // //   );
// // // };

// // // export default DPRPage;


// // import React, { useState, useEffect, useRef } from "react";
// // import axios from "axios";
// // import html2canvas from "html2canvas";
// // import jsPDF from "jspdf";
// // import "./DPRPage.css";

// // // Backend URL
// // const API_URL = "http://localhost:5000/dprs";

// // const DPRPage = () => {
// //   const [dprs, setDprs] = useState([]);
// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [editingIndex, setEditingIndex] = useState(null);
// //   const [search, setSearch] = useState("");
// //   const [sortOption, setSortOption] = useState("latest");
// //   const [form, setForm] = useState({
// //     date: new Date().toISOString().slice(0, 10),
// //     project: "",
// //     progress: 0,
// //     description: "",
// //   });
// //   const listRef = useRef(null);
// //   const [toast, setToast] = useState("");

// //   // ✅ Fetch all DPRs from MySQL
// //   const fetchDprs = async () => {
// //     try {
// //       const res = await axios.get(API_URL);
// //       setDprs(res.data);
// //     } catch (err) {
// //       console.error("Error fetching DPRs:", err);
// //       showToast("❌ Failed to fetch DPRs");
// //     }
// //   };

// //   useEffect(() => {
// //     fetchDprs();
// //   }, []);

// //   const showToast = (msg) => {
// //     setToast(msg);
// //     setTimeout(() => setToast(""), 2500);
// //   };

// //   const openAdd = () => {
// //     setEditingIndex(null);
// //     setForm({
// //       date: new Date().toISOString().slice(0, 10),
// //       project: "",
// //       progress: 0,
// //       description: "",
// //     });
// //     setModalOpen(true);
// //   };

// //   const openEdit = (idx) => {
// //     const item = dprs[idx];
// //     setEditingIndex(idx);
// //     setForm({
// //       date: item.date.slice(0, 10),
// //       project: item.project,
// //       progress: item.progress,
// //       description: item.description,
// //     });
// //     setModalOpen(true);
// //   };

// //   // ✅ Save DPR (Add or Update)
// //   const handleSave = async (e) => {
// //     e.preventDefault();
// //     const payload = { ...form };

// //     try {
// //       if (editingIndex !== null) {
// //         const id = dprs[editingIndex].id;
// //         await axios.put(`${API_URL}/${id}`, payload);
// //         showToast("✅ DPR updated successfully");
// //       } else {
// //         await axios.post(API_URL, payload);
// //         showToast("✅ DPR added successfully");
// //       }
// //       setModalOpen(false);
// //       fetchDprs(); // refresh
// //     } catch (err) {
// //       console.error("Error saving DPR:", err);
// //       showToast("❌ Error saving DPR");
// //     }
// //   };

// //   // ✅ Delete DPR
// //   const handleDelete = async (idx) => {
// //     if (!window.confirm("Delete this DPR?")) return;
// //     const id = dprs[idx].id;
// //     try {
// //       await axios.delete(`${API_URL}/${id}`);
// //       showToast("🗑️ DPR deleted");
// //       fetchDprs();
// //     } catch (err) {
// //       console.error("Error deleting DPR:", err);
// //       showToast("❌ Error deleting DPR");
// //     }
// //   };

// //   // 📄 Export all DPRs to PDF
// //   const exportListToPDF = async () => {
// //     if (!listRef.current) return;
// //     const canvas = await html2canvas(listRef.current, { scale: 2 });
// //     const pdf = new jsPDF("p", "mm", "a4");
// //     const imgData = canvas.toDataURL("image/png");
// //     const pdfWidth = pdf.internal.pageSize.getWidth();
// //     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
// //     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
// //     pdf.save("dpr-list.pdf");
// //     showToast("📄 All DPRs exported as PDF");
// //   };

// //   // 🔍 Filter and Sort DPRs
// //   const filteredDprs = dprs
// //     .filter((d) =>
// //       d.project?.toLowerCase().includes(search.toLowerCase().trim())
// //     )
// //     .sort((a, b) => {
// //       if (sortOption === "latest") return new Date(b.date) - new Date(a.date);
// //       if (sortOption === "oldest") return new Date(a.date) - new Date(b.date);
// //       if (sortOption === "progress") return b.progress - a.progress;
// //       return 0;
// //     });

// //   const avgProgress =
// //     dprs.length > 0
// //       ? Math.round(dprs.reduce((sum, d) => sum + d.progress, 0) / dprs.length)
// //       : 0;

// //   return (
// //     <div className="dpr-page">
// //       <div className="dpr-header">
// //         <div>
// //           <h1>Daily Progress Reports</h1>
// //           <p className="muted">
// //             Track, edit, and export DPRs for your projects.
// //           </p>
// //         </div>
// //         <div className="dpr-actions">
// //           <button className="btn" onClick={openAdd}>
// //             + Add Report
// //           </button>
// //           <button
// //             className="btn outline"
// //             onClick={() => {
// //               if (dprs.length === 0) return alert("No DPRs to export.");
// //               exportListToPDF();
// //             }}
// //           >
// //             Export All (PDF)
// //           </button>
// //         </div>
// //       </div>

// //       <div className="dpr-toolbar">
// //         <input
// //           type="text"
// //           placeholder="🔍 Search project..."
// //           value={search}
// //           onChange={(e) => setSearch(e.target.value)}
// //         />
// //         <select
// //           value={sortOption}
// //           onChange={(e) => setSortOption(e.target.value)}
// //         >
// //           <option value="latest">Sort by Latest</option>
// //           <option value="oldest">Sort by Oldest</option>
// //           <option value="progress">Sort by Progress</option>
// //         </select>
// //       </div>

// //       <div className="dpr-summary">
// //         <span>📄 Total Reports: {dprs.length}</span>
// //         <span>📊 Average Progress: {avgProgress}%</span>
// //       </div>

// //       <div className="dpr-content" ref={listRef}>
// //         {filteredDprs.length === 0 ? (
// //           <div className="empty-state">
// //             <p>
// //               No DPRs found. Click <strong>Add Report</strong> to create one.
// //             </p>
// //           </div>
// //         ) : (
// //           <div className="dpr-grid">
// //             {filteredDprs.map((d, idx) => (
// //               <div className="dpr-card" key={d.id}>
// //                 <div className="dpr-card-header">
// //                   <div>
// //                     <div className="dpr-date">
// //                       {new Date(d.date).toLocaleDateString()}
// //                     </div>
// //                     <div className="dpr-project">{d.project}</div>
// //                   </div>
// //                   <div className="dpr-progress-num">{d.progress}%</div>
// //                 </div>

// //                 <div className="progress-bar">
// //                   <div
// //                     className="progress-fill"
// //                     style={{ width: `${d.progress}%` }}
// //                   />
// //                 </div>

// //                 <div className="dpr-desc">
// //                   {d.description || "No description provided."}
// //                 </div>

// //                 <div className="dpr-card-actions">
// //                   <button className="btn small" onClick={() => openEdit(idx)}>
// //                     Edit
// //                   </button>
// //                   <button
// //                     className="btn small danger"
// //                     onClick={() => handleDelete(idx)}
// //                   >
// //                     Delete
// //                   </button>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       {modalOpen && (
// //         <div className="modal-backdrop" onMouseDown={() => setModalOpen(false)}>
// //           <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
// //             <h3>{editingIndex !== null ? "Edit DPR" : "Add DPR"}</h3>
// //             <form onSubmit={handleSave} className="dpr-form">
// //               <label>
// //                 Date
// //                 <input
// //                   type="date"
// //                   value={form.date}
// //                   onChange={(e) =>
// //                     setForm((s) => ({ ...s, date: e.target.value }))
// //                   }
// //                   required
// //                 />
// //               </label>

// //               <label>
// //                 Project Name
// //                 <input
// //                   type="text"
// //                   value={form.project}
// //                   onChange={(e) =>
// //                     setForm((s) => ({ ...s, project: e.target.value }))
// //                   }
// //                   required
// //                 />
// //               </label>

// //               <label>
// //                 Progress (%)
// //                 <input
// //                   type="number"
// //                   min="0"
// //                   max="100"
// //                   value={form.progress}
// //                   onChange={(e) =>
// //                     setForm((s) => ({
// //                       ...s,
// //                       progress: Number(e.target.value),
// //                     }))
// //                   }
// //                   required
// //                 />
// //               </label>

// //               <label>
// //                 Description
// //                 <textarea
// //                   rows="4"
// //                   value={form.description}
// //                   onChange={(e) =>
// //                     setForm((s) => ({ ...s, description: e.target.value }))
// //                   }
// //                   placeholder="Describe today's work..."
// //                 />
// //               </label>

// //               <div className="modal-actions">
// //                 <button
// //                   type="button"
// //                   className="btn outline"
// //                   onClick={() => setModalOpen(false)}
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button type="submit" className="btn">
// //                   {editingIndex !== null ? "Save Changes" : "Add Report"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}

// //       {toast && <div className="toast">{toast}</div>}
// //     </div>
// //   );
// // };

// // export default DPRPage;


// // src/pages/DPR.jsx
// import React, { useEffect, useState } from "react";

// export default function DPR() {
//   const [reports, setReports] = useState([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [form, setForm] = useState({ date: "", project_id: "", project_name: "", progress: 0, description: "" });
//   const [editing, setEditing] = useState(null);

//   const fetchReports = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/dpr_reports");
//       const data = await res.json();
//       setReports(data);
//     } catch (err) {
//       console.error(err);
//       setReports([]);
//     }
//   };

//   useEffect(() => { fetchReports(); }, []);

//   const openModal = (report = null) => {
//     if (report) { setEditing(report); setForm(report); }
//     else { setEditing(null); setForm({ date: "", project_id: "", project_name: "", progress: 0, description: "" }); }
//     setModalOpen(true);
//   };

//   const handleSave = async () => {
//     try {
//       if (editing) {
//         await fetch(`http://localhost:5000/api/dpr_reports/${editing.id}`, {
//           method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
//         });
//       } else {
//         await fetch("http://localhost:5000/api/dpr_reports", {
//           method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
//         });
//       }
//       await fetchReports();
//       setModalOpen(false);
//     } catch (err) { console.error(err); alert("Save failed"); }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete?")) return;
//     try {
//       await fetch(`http://localhost:5000/api/dpr_reports/${id}`, { method: "DELETE" });
//       fetchReports();
//     } catch (err) { console.error(err); alert("Delete failed"); }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>DPR Reports</h2>
//       <button onClick={() => openModal()}>Add Report</button>
//       <table style={{ width: "100%", marginTop: 16, borderCollapse: "collapse" }}>
//         <thead>
//           <tr><th>Date</th><th>Project</th><th>Progress</th><th>Description</th><th>Actions</th></tr>
//         </thead>
//         <tbody>
//           {reports.map(r => (
//             <tr key={r.id}>
//               <td>{r.date}</td>
//               <td>{r.project_name}</td>
//               <td>{r.progress}</td>
//               <td>{r.description}</td>
//               <td>
//                 <button onClick={() => openModal(r)}>Edit</button>
//                 <button onClick={() => handleDelete(r.id)} style={{ marginLeft: 6 }}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {modalOpen && (
//         <div style={modalStyle}>
//           <h3>{editing ? "Edit DPR" : "Add DPR"}</h3>
//           <input type="date" value={form.date || ""} onChange={e => setForm({...form, date: e.target.value})}/>
//           <input placeholder="Project ID" value={form.project_id || ""} onChange={e => setForm({...form, project_id: e.target.value})}/>
//           <input placeholder="Project Name" value={form.project_name || ""} onChange={e => setForm({...form, project_name: e.target.value})}/>
//           <input type="number" placeholder="Progress" value={form.progress} onChange={e => setForm({...form, progress: e.target.value})}/>
//           <textarea placeholder="Description" value={form.description || ""} onChange={e => setForm({...form, description: e.target.value})}/>
//           <div style={{ marginTop: 10 }}>
//             <button onClick={handleSave}>{editing ? "Update" : "Add"}</button>
//             <button onClick={() => setModalOpen(false)} style={{ marginLeft: 8 }}>Cancel</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// const modalStyle = {
//   position: "fixed", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
//   background: "#fff", padding: 16, borderRadius: 8, zIndex: 999
// };


// src/components/DPR.jsx
// src/pages/DPR.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";
import "./DPR.css"; // We'll add styling here

Modal.setAppElement("#root");

const DPR = () => {
  const [reports, setReports] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ date: "", project: "", progress: 0, description: "" });
  const [editing, setEditing] = useState(null);
  const [searchText, setSearchText] = useState("");

  // Fetch DPR reports
  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dpr_reports");
      setReports(res.data || []);
    } catch (err) {
      console.error("Failed to fetch DPR reports:", err);
      setReports([]);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Open modal for Add or Edit
  const openModal = (report = null) => {
    if (report) {
      setEditing(report);
      setForm({ ...report });
    } else {
      setEditing(null);
      setForm({ date: "", project: "", progress: 0, description: "" });
    }
    setModalOpen(true);
  };

  // Save report (Add or Edit)
  const handleSave = async () => {
    if (!form.project || !form.date) {
      return alert("Date and Project fields are required.");
    }
    try {
      if (editing) {
        await axios.put(`http://localhost:5000/api/dpr_reports/${editing.id}`, form);
        alert("✅ Report updated successfully");
      } else {
        await axios.post("http://localhost:5000/api/dpr_reports", form);
        alert("✅ Report added successfully");
      }
      fetchReports();
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save report");
    }
  };

  // Delete report
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/dpr_reports/${id}`);
      fetchReports();
      alert("✅ Report deleted");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete report");
    }
  };

  // Filter reports safely
  const filteredReports = reports.filter((r) =>
    (r.project || "").toLowerCase().includes(searchText.toLowerCase()) ||
    (r.description || "").toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="dpr-container">
      <h2>DPR Reports</h2>

      <div className="dpr-controls">
        <input
          type="text"
          placeholder="Search by project or description"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button className="btn-add" onClick={() => openModal()}>
          Add Report
        </button>
      </div>

      <div className="table-responsive">
        <table className="dpr-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Project</th>
              <th>Progress (%)</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>No reports found</td>
              </tr>
            ) : (
              filteredReports.map((r, idx) => (
                <tr key={r.id}>
                  <td>{idx + 1}</td>
                  <td>{r.date || "-"}</td>
                  <td>{r.project || "-"}</td>
                  <td>{r.progress || 0}</td>
                  <td>{r.description || "-"}</td>
                  <td>
                    <button className="btn-edit" onClick={() => openModal(r)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(r.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        contentLabel={editing ? "Edit DPR Report" : "Add DPR Report"}
        className="modal"
        overlayClassName="modal-overlay"
      >
        <h3>{editing ? "Edit DPR Report" : "Add DPR Report"}</h3>
        <div className="modal-form">
          <label>Date:</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <label>Project:</label>
          <input
            type="text"
            placeholder="Project Name"
            value={form.project}
            onChange={(e) => setForm({ ...form, project: e.target.value })}
          />

          <label>Progress (%):</label>
          <input
            type="number"
            min="0"
            max="100"
            value={form.progress}
            onChange={(e) => setForm({ ...form, progress: e.target.value })}
          />

          <label>Description:</label>
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <div className="modal-buttons">
            <button onClick={handleSave} className="btn-save">{editing ? "Update" : "Add"}</button>
            <button onClick={() => setModalOpen(false)} className="btn-cancel">Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DPR;
