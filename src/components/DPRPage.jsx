// import React, { useState, useEffect, useRef } from "react";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import "./DPRPage.css";

// const LOCAL_KEY = "pmtool_dprs_v2";

// const DPRPage = () => {
//   const [dprs, setDprs] = useState([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [search, setSearch] = useState("");
//   const [sortOption, setSortOption] = useState("latest");
//   const [form, setForm] = useState({
//     date: new Date().toISOString().slice(0, 10),
//     project: "",
//     progress: 0,
//     description: "",
//   });
//   const listRef = useRef(null);
//   const [toast, setToast] = useState("");

//   useEffect(() => {
//     const raw = localStorage.getItem(LOCAL_KEY);
//     if (raw) {
//       try {
//         setDprs(JSON.parse(raw));
//       } catch {
//         setDprs([]);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem(LOCAL_KEY, JSON.stringify(dprs));
//   }, [dprs]);

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(""), 2500);
//   };

//   const openAdd = () => {
//     setEditingIndex(null);
//     setForm({
//       date: new Date().toISOString().slice(0, 10),
//       project: "",
//       progress: 0,
//       description: "",
//     });
//     setModalOpen(true);
//   };

//   const openEdit = (idx) => {
//     const item = dprs[idx];
//     setEditingIndex(idx);
//     setForm({
//       date: item.date,
//       project: item.project,
//       progress: item.progress,
//       description: item.description,
//     });
//     setModalOpen(true);
//   };

//   const handleSave = (e) => {
//     e.preventDefault();
//     const payload = { ...form, createdAt: new Date().toISOString() };
//     if (editingIndex !== null) {
//       setDprs((prev) =>
//         prev.map((p, i) => (i === editingIndex ? { ...p, ...payload } : p))
//       );
//       showToast("✅ DPR updated successfully");
//     } else {
//       setDprs((prev) => [payload, ...prev]);
//       showToast("✅ DPR added successfully");
//     }
//     setModalOpen(false);
//   };

//   const handleDelete = (idx) => {
//     if (!window.confirm("Delete this DPR?")) return;
//     setDprs((prev) => prev.filter((_, i) => i !== idx));
//     showToast("🗑️ DPR deleted");
//   };

//   const exportListToPDF = async () => {
//     if (!listRef.current) return;
//     const element = listRef.current;
//     const canvas = await html2canvas(element, { scale: 2 });
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF("p", "mm", "a4");
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save("dpr-list.pdf");
//     showToast("📄 All DPRs exported as PDF");
//   };

//   const exportSingleToPDF = async (idx) => {
//     const node = document.getElementById(`dpr-card-${idx}`);
//     if (!node) return;
//     const canvas = await html2canvas(node, { scale: 2 });
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF("p", "mm", "a4");
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save(`dpr_${idx + 1}.pdf`);
//     showToast("📄 DPR exported");
//   };

//   const filteredDprs = dprs
//     .filter((d) =>
//       d.project.toLowerCase().includes(search.toLowerCase().trim())
//     )
//     .sort((a, b) => {
//       if (sortOption === "latest")
//         return new Date(b.date) - new Date(a.date);
//       if (sortOption === "oldest")
//         return new Date(a.date) - new Date(b.date);
//       if (sortOption === "progress")
//         return b.progress - a.progress;
//       return 0;
//     });

//   const avgProgress =
//     dprs.length > 0
//       ? Math.round(dprs.reduce((sum, d) => sum + d.progress, 0) / dprs.length)
//       : 0;

//   return (
//     <div className="dpr-page">
//       <div className="dpr-header">
//         <div>
//           <h1>Daily Progress Reports</h1>
//           <p className="muted">Track, edit and export DPRs for your projects.</p>
//         </div>
//         <div className="dpr-actions">
//           <button className="btn" onClick={openAdd}>
//             + Add Report
//           </button>
//           <button
//             className="btn outline"
//             onClick={() => {
//               if (dprs.length === 0) return alert("No DPRs to export.");
//               exportListToPDF();
//             }}
//           >
//             Export All (PDF)
//           </button>
//         </div>
//       </div>

//       <div className="dpr-toolbar">
//         <input
//           type="text"
//           placeholder="🔍 Search project..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <select
//           value={sortOption}
//           onChange={(e) => setSortOption(e.target.value)}
//         >
//           <option value="latest">Sort by Latest</option>
//           <option value="oldest">Sort by Oldest</option>
//           <option value="progress">Sort by Progress</option>
//         </select>
//       </div>

//       <div className="dpr-summary">
//         <span>📄 Total Reports: {dprs.length}</span>
//         <span>📊 Average Progress: {avgProgress}%</span>
//       </div>

//       <div className="dpr-content" ref={listRef}>
//         {filteredDprs.length === 0 ? (
//           <div className="empty-state">
//             <p>
//               No DPRs found. Click <strong>Add Report</strong> to create one.
//             </p>
//           </div>
//         ) : (
//           <div className="dpr-grid">
//             {filteredDprs.map((d, idx) => (
//               <div className="dpr-card" key={idx} id={`dpr-card-${idx}`}>
//                 <div className="dpr-card-header">
//                   <div>
//                     <div className="dpr-date">
//                       {new Date(d.date).toLocaleDateString()}
//                     </div>
//                     <div className="dpr-project">{d.project}</div>
//                   </div>
//                   <div className="dpr-progress-num">{d.progress}%</div>
//                 </div>

//                 <div className="progress-bar">
//                   <div
//                     className="progress-fill"
//                     style={{ width: `${d.progress}%` }}
//                   />
//                 </div>

//                 <div className="dpr-desc">
//                   {d.description || "No description provided."}
//                 </div>

//                 <div className="dpr-meta">
//                   <small>
//                     Saved: {new Date(d.createdAt).toLocaleString()}
//                   </small>
//                 </div>

//                 <div className="dpr-card-actions">
//                   <button className="btn small" onClick={() => openEdit(idx)}>
//                     Edit
//                   </button>
//                   <button
//                     className="btn small outline"
//                     onClick={() => exportSingleToPDF(idx)}
//                   >
//                     Export
//                   </button>
//                   <button
//                     className="btn small danger"
//                     onClick={() => handleDelete(idx)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {modalOpen && (
//         <div className="modal-backdrop" onMouseDown={() => setModalOpen(false)}>
//           <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
//             <h3>{editingIndex !== null ? "Edit DPR" : "Add DPR"}</h3>
//             <form onSubmit={handleSave} className="dpr-form">
//               <label>
//                 Date
//                 <input
//                   type="date"
//                   value={form.date}
//                   onChange={(e) =>
//                     setForm((s) => ({ ...s, date: e.target.value }))
//                   }
//                   required
//                 />
//               </label>

//               <label>
//                 Project Name
//                 <input
//                   type="text"
//                   value={form.project}
//                   onChange={(e) =>
//                     setForm((s) => ({ ...s, project: e.target.value }))
//                   }
//                   required
//                 />
//               </label>

//               <label>
//                 Progress (%)
//                 <input
//                   type="number"
//                   min="0"
//                   max="100"
//                   value={form.progress}
//                   onChange={(e) =>
//                     setForm((s) => ({ ...s, progress: Number(e.target.value) }))
//                   }
//                   required
//                 />
//               </label>

//               <label>
//                 Description
//                 <textarea
//                   rows="4"
//                   value={form.description}
//                   onChange={(e) =>
//                     setForm((s) => ({ ...s, description: e.target.value }))
//                   }
//                   placeholder="Describe today's work, issues, and next steps..."
//                 />
//               </label>

//               <div className="modal-actions">
//                 <button
//                   type="button"
//                   className="btn outline"
//                   onClick={() => setModalOpen(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button type="submit" className="btn">
//                   {editingIndex !== null ? "Save Changes" : "Add Report"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {toast && <div className="toast">{toast}</div>}
//     </div>
//   );
// };

// export default DPRPage;


import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./DPRPage.css";

const API_URL = "http://localhost:5000/dprs";

const DPRPage = () => {
  const [dprs, setDprs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("latest");
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10), // ✅ only YYYY-MM-DD
    project: "",
    progress: 0,
    description: "",
  });
  const listRef = useRef(null);
  const [toast, setToast] = useState("");

  // ✅ Fetch all DPRs from MySQL
  const fetchDprs = async () => {
    try {
      const res = await axios.get(API_URL);
      setDprs(res.data);
    } catch (err) {
      console.error("Error fetching DPRs:", err);
    }
  };

  useEffect(() => {
    fetchDprs();
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const openAdd = () => {
    setEditingIndex(null);
    setForm({
      date: new Date().toISOString().slice(0, 10),
      project: "",
      progress: 0,
      description: "",
    });
    setModalOpen(true);
  };

  const openEdit = (idx) => {
    const item = dprs[idx];
    setEditingIndex(idx);
    setForm({
      date: item.date ? item.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
      project: item.project,
      progress: item.progress,
      description: item.description,
    });
    setModalOpen(true);
  };

  // ✅ Save DPR (Add or Update)
  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      date: form.date.slice(0, 10), // ✅ format fixed for MySQL DATE
    };

    try {
      if (editingIndex !== null) {
        const id = dprs[editingIndex].id;
        await axios.put(`${API_URL}/${id}`, payload);
        showToast("✅ DPR updated successfully");
      } else {
        const res = await axios.post(API_URL, payload);
        console.log("DPR Added:", res.data);
        showToast("✅ DPR added successfully");
      }

      setModalOpen(false);
      fetchDprs();
    } catch (err) {
      console.error("Error saving DPR:", err);
      showToast("❌ Error saving DPR");
    }
  };

  // 🗑️ Delete DPR
  const handleDelete = async (idx) => {
    if (!window.confirm("Delete this DPR?")) return;
    const id = dprs[idx].id;
    try {
      await axios.delete(`${API_URL}/${id}`);
      showToast("🗑️ DPR deleted");
      fetchDprs();
    } catch (err) {
      console.error("Error deleting DPR:", err);
    }
  };

  // 📄 Export All DPRs to PDF
  const exportListToPDF = async () => {
    if (!listRef.current) return;
    const canvas = await html2canvas(listRef.current, { scale: 2 });
    const pdf = new jsPDF("p", "mm", "a4");
    const imgData = canvas.toDataURL("image/png");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("dpr-list.pdf");
    showToast("📄 All DPRs exported as PDF");
  };

  const filteredDprs = dprs
    .filter((d) =>
      d.project.toLowerCase().includes(search.toLowerCase().trim())
    )
    .sort((a, b) => {
      if (sortOption === "latest") return new Date(b.date) - new Date(a.date);
      if (sortOption === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortOption === "progress") return b.progress - a.progress;
      return 0;
    });

  const avgProgress =
    dprs.length > 0
      ? Math.round(dprs.reduce((sum, d) => sum + d.progress, 0) / dprs.length)
      : 0;

  return (
    <div className="dpr-page">
      <div className="dpr-header">
        <div>
          <h1>Daily Progress Reports</h1>
          <p className="muted">
            Track, edit and export DPRs for your projects.
          </p>
        </div>
        <div className="dpr-actions">
          <button className="btn" onClick={openAdd}>
            + Add Report
          </button>
          <button
            className="btn outline"
            onClick={() => {
              if (dprs.length === 0) return alert("No DPRs to export.");
              exportListToPDF();
            }}
          >
            Export All (PDF)
          </button>
        </div>
      </div>

      <div className="dpr-toolbar">
        <input
          type="text"
          placeholder="🔍 Search project..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="latest">Sort by Latest</option>
          <option value="oldest">Sort by Oldest</option>
          <option value="progress">Sort by Progress</option>
        </select>
      </div>

      <div className="dpr-summary">
        <span>📄 Total Reports: {dprs.length}</span>
        <span>📊 Average Progress: {avgProgress}%</span>
      </div>

      <div className="dpr-content" ref={listRef}>
        {filteredDprs.length === 0 ? (
          <div className="empty-state">
            <p>
              No DPRs found. Click <strong>Add Report</strong> to create one.
            </p>
          </div>
        ) : (
          <div className="dpr-grid">
            {filteredDprs.map((d, idx) => (
              <div className="dpr-card" key={idx}>
                <div className="dpr-card-header">
                  <div>
                    <div className="dpr-date">
                      {new Date(d.date).toLocaleDateString()}
                    </div>
                    <div className="dpr-project">{d.project}</div>
                  </div>
                  <div className="dpr-progress-num">{d.progress}%</div>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${d.progress}%` }}
                  />
                </div>

                <div className="dpr-desc">
                  {d.description || "No description provided."}
                </div>

                <div className="dpr-card-actions">
                  <button className="btn small" onClick={() => openEdit(idx)}>
                    Edit
                  </button>
                  <button
                    className="btn small danger"
                    onClick={() => handleDelete(idx)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={() => setModalOpen(false)}>
          <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
            <h3>{editingIndex !== null ? "Edit DPR" : "Add DPR"}</h3>
            <form onSubmit={handleSave} className="dpr-form">
              <label>
                Date
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, date: e.target.value }))
                  }
                  required
                />
              </label>

              <label>
                Project Name
                <input
                  type="text"
                  value={form.project}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, project: e.target.value }))
                  }
                  required
                />
              </label>

              <label>
                Progress (%)
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={form.progress}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, progress: Number(e.target.value) }))
                  }
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  rows="4"
                  value={form.description}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, description: e.target.value }))
                  }
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn outline"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn">
                  {editingIndex !== null ? "Save Changes" : "Add Report"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default DPRPage;
