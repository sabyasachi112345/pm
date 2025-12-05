// import React, { useState, useEffect, useRef } from "react";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import * as XLSX from "xlsx";
// import companyLogo from "../assets/logo.png";
// import "./QuoteDetails.css";

// const initialHeader = {
//   companyLogo: companyLogo,
//   companyName: "QALITORS ENGINEERING PVT. LTD",
//   companyAddress:
//     "Esplanade One Mall, 6th Floor – 626/627 (Office Area), Industrial Area Estate, Rasulgarh, Bhubaneswar, Odisha – 751010.",
//   companyContact:
//     "GST NO: 21AAACQ7682H1ZE | Mob: +91 9437018101 | Email: headoffice@qalitors.com | Website: www.qalitors.com",
//   refNo: "Ref# QEPL/PROJECTCODE/CONTRACTOR/25-26/00X",
//   date: "24 OCT 2025",
//   billTo:
//     "PLOT NO. A 1-2, MIDC AREA, GHUGUS, DIST. CHANDRAPUR, Maharashtra (27)",
//   poNo: "5500001269, 18 Oct, 2025",
//   buyer: "HARIDAS PARAKKANI (GHG321)",
//   buyerContact: "7719066856",
//   buyerEmail: "HAPARAKKANI@LLOYDS.IN",
//   vendorName: "QALITORS ENGINEERING PVT LTD",
//   vendorAddress:
//     "Office area, 6th Floor Esplanade One Mall, Industrial Estate, Bhubaneswar 751010, Orissa (21)",
//   vendorEmail: "headoffice@qalitors.com",
//   vendorGSTIN: "21AAACQ7682H1ZE",
//   consigneeName: "LMEL - Ghugus",
//   consigneeAddress:
//     "PLOT NO. A 1-2, MIDC AREA, GHUGUS, DIST. CHANDRAPUR 442505, Maharashtra (27)",
//   consigneeEmail: "plantemail@lloyds.com",
//   consigneeGSTIN: "27AAACL0830E1Z1",
// };

// const initialTerms = `To,
// Sub: Work Order for Civil Works of Coke Oven Construction for 1.2 MTPA Integrated Steel Plant at LMEL, Ghugus.

// With reference to your offer, we are pleased to issue the Work Order for Civil Works of Coke Oven Construction for 1.2 MTPA Integrated Steel Plant at LMEL, Ghugus with terms and conditions mentioned as under:`;

// const toNumber = (v) => {
//   if (v === "" || v === null || v === undefined) return 0;
//   const n = Number(v);
//   return Number.isNaN(n) ? 0 : n;
// };

// const QuoteDetails = () => {
//   const [header, setHeader] = useState(() => {
//     const saved = localStorage.getItem("quote_header");
//     return saved ? JSON.parse(saved) : initialHeader;
//   });

//   const [items, setItems] = useState(() => {
//     const saved = localStorage.getItem("quote_items");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [terms, setTerms] = useState(() => {
//     const saved = localStorage.getItem("quote_terms");
//     return saved || initialTerms;
//   });

//   const [globalEdit, setGlobalEdit] = useState(false);
//   const [submittedMsg, setSubmittedMsg] = useState("");
//   const printRef = useRef(null);

//   useEffect(() => {
//     localStorage.setItem("quote_header", JSON.stringify(header));
//     localStorage.setItem("quote_items", JSON.stringify(items));
//     localStorage.setItem("quote_terms", terms);
//   }, [header, items, terms]);

//   const handleHeaderChange = (field, value) =>
//     setHeader((prev) => ({ ...prev, [field]: value }));

//   const handleAddItem = () => {
//     setItems((prev) => [
//       ...prev,
//       {
//         id: Date.now(),
//         serviceCode: "",
//         particulars: "",
//         qty: 0,
//         uom: "",
//         rate: 0,
//         disc: 0,
//         tax: 0,
//       },
//     ]);
//   };

//   const handleItemChange = (id, field, rawValue) => {
//     const value =
//       ["qty", "rate", "disc", "tax"].includes(field) ? toNumber(rawValue) : rawValue;
//     setItems((prev) =>
//       prev.map((it) => (it.id === id ? { ...it, [field]: value } : it))
//     );
//   };

//   const handleDeleteItem = (id) =>
//     setItems((prev) => prev.filter((it) => it.id !== id));

//   const handleImportFile = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       const data = new Uint8Array(ev.target.result);
//       const workbook = XLSX.read(data, { type: "array" });
//       const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
//       const imported = sheet.map((row, i) => ({
//         id: Date.now() + i,
//         serviceCode: row["Service Code"] || row["Service"] || "",
//         particulars: row["Particulars"] || row["Description"] || "",
//         qty: toNumber(row["Qty"] || row["Quantity"]),
//         uom: row["UoM"] || row["Unit"] || "",
//         rate: toNumber(row["Rate"]),
//         disc: toNumber(row["Disc%"] || row["Discount%"]),
//         tax: toNumber(row["Tax%"] || row["GST%"]),
//       }));
//       setItems(imported);
//       flashMessage("✅ Items imported");
//     };
//     reader.readAsArrayBuffer(file);
//   };

//   const calcNetPrice = (it) =>
//     toNumber(it.qty) * toNumber(it.rate) * (1 - toNumber(it.disc) / 100);
//   const calcTotal = (it) => calcNetPrice(it) * (1 + toNumber(it.tax) / 100);
//   const totalValue = items.reduce((s, it) => s + calcTotal(it), 0);

//   const flashMessage = (msg) => {
//     setSubmittedMsg(msg);
//     setTimeout(() => setSubmittedMsg(""), 2500);
//   };

//   const handleSaveAll = () => {
//     localStorage.setItem("quote_header", JSON.stringify(header));
//     localStorage.setItem("quote_items", JSON.stringify(items));
//     localStorage.setItem("quote_terms", terms);
//     flashMessage("✅ All data saved");
//     setGlobalEdit(false);
//   };

//   const generatePDF = async () => {
//     const element = printRef.current;
//     const canvas = await html2canvas(element, { scale: 3, useCORS: true });
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF("p", "pt", "a4");
//     const width = pdf.internal.pageSize.getWidth();
//     const height = (canvas.height * width) / canvas.width;
//     pdf.addImage(imgData, "PNG", 0, 0, width, height);
//     pdf.save("Work_Order.pdf");
//     flashMessage("⬇️ PDF downloaded");
//   };

//   return (
//     <div className="quote-container">
//       {/* Toolbar */}
//       <div className="toolbar">
//         <div className="toolbar-left">
//           <button onClick={handleAddItem}>➕ Add Row</button>
//           <label className="import-btn">
//             📂 Import File
//             <input
//               type="file"
//               accept=".xlsx,.xls,.csv"
//               onChange={handleImportFile}
//               style={{ display: "none" }}
//             />
//           </label>
//         </div>
//         <div className="toolbar-right">
//           <button onClick={() => setGlobalEdit((p) => !p)}>
//             {globalEdit ? "🔒 Stop Editing" : "✏️ Edit Document"}
//           </button>
//           <button onClick={handleSaveAll}>💾 Save All</button>
//           <button onClick={generatePDF}>⬇️ Download PDF</button>
//         </div>
//       </div>

//       {/* Printable area */}
//       <div id="quote-print-area" ref={printRef} className="quote-body full-width">
//         {/* Header */}
//         <div className="quote-header">
//           <div className="logo-section">
//             <img src={header.companyLogo} alt="Logo" className="logo-centered" />
//           </div>

//           <div className="company-details">
//             {globalEdit ? (
//               <>
//                 <input
//                   value={header.companyName}
//                   onChange={(e) => handleHeaderChange("companyName", e.target.value)}
//                   className="edit-company fixed-input"
//                 />
//                 <textarea
//                   value={header.companyAddress}
//                   onChange={(e) => handleHeaderChange("companyAddress", e.target.value)}
//                   className="fixed-textarea"
//                 />
//                 <textarea
//                   value={header.companyContact}
//                   onChange={(e) => handleHeaderChange("companyContact", e.target.value)}
//                   className="fixed-textarea"
//                 />
//               </>
//             ) : (
//               <>
//                 <h2 className="company-name">{header.companyName}</h2>
//                 <p className="company-address">{header.companyAddress}</p>
//                 <p className="company-contact">{header.companyContact}</p>
//               </>
//             )}
//           </div>

//           {/* ✅ Updated aligned Quote Title section */}
//           <div className="quote-title-section">
//             <h3 className="po-title">QUOTE ORDER</h3>
//             <div className="ref-date-container">
//               {globalEdit ? (
//                 <>
//                   <input
//                     value={header.refNo}
//                     onChange={(e) => handleHeaderChange("refNo", e.target.value)}
//                     className="fixed-input ref-no"
//                   />
//                   <input
//                     value={header.date}
//                     onChange={(e) => handleHeaderChange("date", e.target.value)}
//                     className="fixed-input date right-align"
//                   />
//                 </>
//               ) : (
//                 <div className="ref-date-display">
//                   <p className="ref-no"><b>Ref No:</b> {header.refNo}</p>
//                   <p className="date right-align"><b>Date:</b> {header.date}</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* PO Info */}
//         <table className="po-table full-border">
//           <tbody>
//             <tr>
//               <td>
//                 <div className="small-label">Bill To:</div>
//                 {globalEdit ? (
//                   <textarea
//                     value={header.billTo}
//                     onChange={(e) => handleHeaderChange("billTo", e.target.value)}
//                     className="bill-box"
//                   />
//                 ) : (
//                   <div className="bill-box">{header.billTo}</div>
//                 )}
//               </td>
//               <td>
//                 {["poNo", "buyer", "buyerContact", "buyerEmail"].map((key) =>
//                   globalEdit ? (
//                     <div key={key}>
//                       <b>{key.replace(/([A-Z])/g, " $1")}:</b>{" "}
//                       <input
//                         value={header[key]}
//                         onChange={(e) => handleHeaderChange(key, e.target.value)}
//                         className="fixed-input"
//                       />
//                     </div>
//                   ) : (
//                     <div key={key}>
//                       <b>{key.replace(/([A-Z])/g, " $1")}:</b> {header[key]}
//                     </div>
//                   )
//                 )}
//               </td>
//             </tr>
//             <tr>
//               <td>
//                 {["vendorName", "vendorAddress", "vendorEmail", "vendorGSTIN"].map((key) =>
//                   globalEdit ? (
//                     <div key={key}>
//                       <b>{key.replace(/([A-Z])/g, " $1")}:</b>{" "}
//                       <input
//                         value={header[key]}
//                         onChange={(e) => handleHeaderChange(key, e.target.value)}
//                         className="fixed-input"
//                       />
//                     </div>
//                   ) : (
//                     <div key={key}>
//                       <b>{key.replace(/([A-Z])/g, " $1")}:</b> {header[key]}
//                     </div>
//                   )
//                 )}
//               </td>
//               <td>
//                 {["consigneeName", "consigneeAddress", "consigneeEmail", "consigneeGSTIN"].map(
//                   (key) =>
//                     globalEdit ? (
//                       <div key={key}>
//                         <b>{key.replace(/([A-Z])/g, " $1")}:</b>{" "}
//                         <input
//                           value={header[key]}
//                           onChange={(e) => handleHeaderChange(key, e.target.value)}
//                           className="fixed-input"
//                         />
//                       </div>
//                     ) : (
//                       <div key={key}>
//                         <b>{key.replace(/([A-Z])/g, " $1")}:</b> {header[key]}
//                       </div>
//                     )
//                 )}
//               </td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Items Table */}
//         <table className="item-table full-border">
//           <thead>
//             <tr>
//               <th>SL</th>
//               <th>Service Code</th>
//               <th>Particulars</th>
//               <th>Qty</th>
//               <th>UoM</th>
//               <th>Rate</th>
//               <th>Disc%</th>
//               <th>Tax%</th>
//               <th>Total</th>
//               {globalEdit && <th>Action</th>}
//             </tr>
//           </thead>
//           <tbody>
//             {items.length === 0 ? (
//               <tr>
//                 <td colSpan="10" className="center-text">No items added</td>
//               </tr>
//             ) : (
//               items.map((it, i) => (
//                 <tr key={it.id}>
//                   <td>{i + 1}</td>
//                   {["serviceCode", "particulars", "qty", "uom", "rate", "disc", "tax"].map(
//                     (key) => (
//                       <td key={key}>
//                         {globalEdit ? (
//                           <input
//                             value={it[key]}
//                             onChange={(e) =>
//                               handleItemChange(it.id, key, e.target.value)
//                             }
//                           />
//                         ) : (
//                           it[key]
//                         )}
//                       </td>
//                     )
//                   )}
//                   <td>{calcTotal(it).toFixed(2)}</td>
//                   {globalEdit && (
//                     <td>
//                       <button
//                         className="delete-btn"
//                         onClick={() => handleDeleteItem(it.id)}
//                       >
//                         ❌
//                       </button>
//                     </td>
//                   )}
//                 </tr>
//               ))
//             )}
//           </tbody>
//           <tfoot>
//             <tr>
//               <td colSpan={globalEdit ? "9" : "8"} className="total-label">
//                 <b>Total Value</b>
//               </td>
//               <td><b>{totalValue.toFixed(2)}</b></td>
//             </tr>
//           </tfoot>
//         </table>

//         {/* Terms Section */}
//         <div className="terms-section">
//           <h3>TERMS & CONDITIONS</h3>
//           {globalEdit ? (
//             <textarea
//               className="terms-textarea"
//               value={terms}
//               onChange={(e) => setTerms(e.target.value)}
//             />
//           ) : (
//             <pre className="terms-text">{terms}</pre>
//           )}
//         </div>
//       </div>

//       {submittedMsg && <div className="saved-message">{submittedMsg}</div>}
//     </div>
//   );
// };

// export default QuoteDetails;








import React, { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";
import * as XLSX from "xlsx";
import companyLogo from "../assets/logo.png";
import "./QuoteDetails.css";

const initialHeader = {
  companyLogo: companyLogo,
  companyName: "QALITORS ENGINEERING PVT. LTD",
  companyAddress:
    "Esplanade One Mall, 6th Floor – 626/627 (Office Area), Industrial Area Estate, Rasulgarh, Bhubaneswar, Odisha – 751010.",
  companyContact:
    "GST NO: 21AAACQ7682H1ZE | Mob: +91 9437018101 | Email: headoffice@qalitors.com | Website: www.qalitors.com",
  refNo: "Ref# QEPL/PROJECTCODE/CONTRACTOR/25-26/00X",
  date: "24 OCT 2025",
  billTo:
    "PLOT NO. A 1-2, MIDC AREA, GHUGUS, DIST. CHANDRAPUR, Maharashtra (27)",
  poNo: "5500001269, 18 Oct, 2025",
  buyer: "HARIDAS PARAKKANI (GHG321)",
  buyerContact: "7719066856",
  buyerEmail: "HAPARAKKANI@LLOYDS.IN",
  vendorName: "QALITORS ENGINEERING PVT LTD",
  vendorAddress:
    "Office area, 6th Floor Esplanade One Mall, Industrial Estate, Bhubaneswar 751010, Orissa (21)",
  vendorEmail: "headoffice@qalitors.com",
  vendorGSTIN: "21AAACQ7682H1ZE",
  consigneeName: "LMEL - Ghugus",
  consigneeAddress:
    "PLOT NO. A 1-2, MIDC AREA, GHUGUS, DIST. CHANDRAPUR 442505, Maharashtra (27)",
  consigneeEmail: "plantemail@lloyds.com",
  consigneeGSTIN: "27AAACL0830E1Z1",
};

const initialTerms = `To,
Sub: Work Order for Civil Works of Coke Oven Construction for 1.2 MTPA Integrated Steel Plant at LMEL, Ghugus.

With reference to your offer, we are pleased to issue the Work Order for Civil Works of Coke Oven Construction for 1.2 MTPA Integrated Steel Plant at LMEL, Ghugus with terms and conditions mentioned as under:`;

const toNumber = (v) => {
  if (v === "" || v === null || v === undefined) return 0;
  const n = Number(v);
  return Number.isNaN(n) ? 0 : n;
};

const QuoteDetails = () => {
  const [header, setHeader] = useState(() => {
    const saved = localStorage.getItem("quote_header");
    return saved ? JSON.parse(saved) : initialHeader;
  });

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("quote_items");
    return saved ? JSON.parse(saved) : [];
  });

  const [terms, setTerms] = useState(() => {
    const saved = localStorage.getItem("quote_terms");
    return saved || initialTerms;
  });

  const [globalEdit, setGlobalEdit] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState("");

  const printRef = useRef(null);

  // 🔄 Auto-save updated data
  useEffect(() => {
    localStorage.setItem("quote_header", JSON.stringify(header));
    localStorage.setItem("quote_items", JSON.stringify(items));
    localStorage.setItem("quote_terms", terms);
  }, [header, items, terms]);

  const handleHeaderChange = (field, value) =>
    setHeader((prev) => ({ ...prev, [field]: value }));

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        serviceCode: "",
        particulars: "",
        qty: 0,
        uom: "",
        rate: 0,
        disc: 0,
        tax: 0,
      },
    ]);
  };

  const handleItemChange = (id, field, rawValue) => {
    const value =
      ["qty", "rate", "disc", "tax"].includes(field) ? toNumber(rawValue) : rawValue;

    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [field]: value } : it))
    );
  };

  const handleDeleteItem = (id) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (ev) => {
      const data = new Uint8Array(ev.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

      const imported = sheet.map((row, i) => ({
        id: Date.now() + i,
        serviceCode: row["Service Code"] || row["Service"] || "",
        particulars: row["Particulars"] || row["Description"] || "",
        qty: toNumber(row["Qty"] || row["Quantity"]),
        uom: row["UoM"] || row["Unit"] || "",
        rate: toNumber(row["Rate"]),
        disc: toNumber(row["Disc%"] || row["Discount%"]),
        tax: toNumber(row["Tax%"] || row["GST%"]),
      }));

      setItems(imported);
      flashMessage("✅ Items imported");
    };

    reader.readAsArrayBuffer(file);
  };

  // ➗ Calculations
  const calcNetPrice = (it) =>
    toNumber(it.qty) * toNumber(it.rate) * (1 - toNumber(it.disc) / 100);

  const calcTotal = (it) => calcNetPrice(it) * (1 + toNumber(it.tax) / 100);

  const totalValue = items.reduce((s, it) => s + calcTotal(it), 0);

  const flashMessage = (msg) => {
    setSubmittedMsg(msg);
    setTimeout(() => setSubmittedMsg(""), 2500);
  };

  const handleSaveAll = () => {
    localStorage.setItem("quote_header", JSON.stringify(header));
    localStorage.setItem("quote_items", JSON.stringify(items));
    localStorage.setItem("quote_terms", terms);
    flashMessage("💾 All data saved");
    setGlobalEdit(false);
  };

  // ============================================================
  // ✅ FINAL MERGED: SAVE TO SERVER + GENERATE PDF
  // ============================================================
  const generatePDF = async () => {
    // 🔵 STEP 1: SAVE DATA TO SERVER
    try {
      await axios.post("http://localhost:5000/api/quote/save", {
        header,
        items,
        terms,
        totalValue,
      });

      flashMessage("💾 Quote saved to database!");
    } catch (err) {
      console.error("Error saving quote:", err);
      flashMessage("❌ Error saving quote to database");
    }

    // 🔵 STEP 2: GENERATE PDF
    const element = printRef.current;
    const canvas = await html2canvas(element, { scale: 3, useCORS: true });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");

    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("Work_Order.pdf");

    flashMessage("⬇️ PDF downloaded");
  };

  return (
    <div className="quote-container">
      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button onClick={handleAddItem}>➕ Add Row</button>

          <label className="import-btn">
            📂 Import File
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleImportFile}
              style={{ display: "none" }}
            />
          </label>
        </div>

        <div className="toolbar-right">
          <button onClick={() => setGlobalEdit((p) => !p)}>
            {globalEdit ? "🔒 Stop Editing" : "✏️ Edit Document"}
          </button>

          <button onClick={handleSaveAll}>💾 Save All</button>

          <button onClick={generatePDF}>⬇️ Download PDF</button>
        </div>
      </div>

      {/* Printable section */}
      <div id="quote-print-area" ref={printRef} className="quote-body full-width">

        {/* HEADER */}
        <div className="quote-header">
          <div className="logo-section">
            <img src={header.companyLogo} alt="Logo" className="logo-centered" />
          </div>

          <div className="company-details">
            {globalEdit ? (
              <>
                <input
                  value={header.companyName}
                  onChange={(e) => handleHeaderChange("companyName", e.target.value)}
                  className="edit-company fixed-input"
                />

                <textarea
                  value={header.companyAddress}
                  onChange={(e) => handleHeaderChange("companyAddress", e.target.value)}
                  className="fixed-textarea"
                />

                <textarea
                  value={header.companyContact}
                  onChange={(e) => handleHeaderChange("companyContact", e.target.value)}
                  className="fixed-textarea"
                />
              </>
            ) : (
              <>
                <h2 className="company-name">{header.companyName}</h2>
                <p className="company-address">{header.companyAddress}</p>
                <p className="company-contact">{header.companyContact}</p>
              </>
            )}
          </div>

          <div className="quote-title-section">
            <h3 className="po-title">QUOTE ORDER</h3>

            <div className="ref-date-container">
              {globalEdit ? (
                <>
                  <input
                    value={header.refNo}
                    onChange={(e) => handleHeaderChange("refNo", e.target.value)}
                    className="fixed-input ref-no"
                  />
                  <input
                    value={header.date}
                    onChange={(e) => handleHeaderChange("date", e.target.value)}
                    className="fixed-input date right-align"
                  />
                </>
              ) : (
                <div className="ref-date-display">
                  <p><b>Ref No:</b> {header.refNo}</p>
                  <p><b>Date:</b> {header.date}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* PO INFO */}
        <table className="po-table full-border">
          <tbody>
            <tr>
              <td>
                <div className="small-label">Bill To:</div>

                {globalEdit ? (
                  <textarea
                    value={header.billTo}
                    onChange={(e) => handleHeaderChange("billTo", e.target.value)}
                    className="bill-box"
                  />
                ) : (
                  <div className="bill-box">{header.billTo}</div>
                )}
              </td>

              <td>
                {["poNo", "buyer", "buyerContact", "buyerEmail"].map((key) =>
                  globalEdit ? (
                    <div key={key}>
                      <b>{key.replace(/([A-Z])/g, " $1")}:</b>
                      <input
                        value={header[key]}
                        onChange={(e) => handleHeaderChange(key, e.target.value)}
                        className="fixed-input"
                      />
                    </div>
                  ) : (
                    <div key={key}>
                      <b>{key.replace(/([A-Z])/g, " $1")}:</b> {header[key]}
                    </div>
                  )
                )}
              </td>
            </tr>

            <tr>
              <td>
                {["vendorName", "vendorAddress", "vendorEmail", "vendorGSTIN"].map(
                  (key) =>
                    globalEdit ? (
                      <div key={key}>
                        <b>{key.replace(/([A-Z])/g, " $1")}:</b>
                        <input
                          value={header[key]}
                          onChange={(e) => handleHeaderChange(key, e.target.value)}
                          className="fixed-input"
                        />
                      </div>
                    ) : (
                      <div key={key}>
                        <b>{key.replace(/([A-Z])/g, " $1")}:</b> {header[key]}
                      </div>
                    )
                )}
              </td>

              <td>
                {[
                  "consigneeName",
                  "consigneeAddress",
                  "consigneeEmail",
                  "consigneeGSTIN",
                ].map((key) =>
                  globalEdit ? (
                    <div key={key}>
                      <b>{key.replace(/([A-Z])/g, " $1")}:</b>
                      <input
                        value={header[key]}
                        onChange={(e) => handleHeaderChange(key, e.target.value)}
                        className="fixed-input"
                      />
                    </div>
                  ) : (
                    <div key={key}>
                      <b>{key.replace(/([A-Z])/g, " $1")}:</b> {header[key]}
                    </div>
                  )
                )}
              </td>
            </tr>
          </tbody>
        </table>

        {/* ITEMS TABLE */}
        <table className="item-table full-border">
          <thead>
            <tr>
              <th>SL</th>
              <th>Service Code</th>
              <th>Particulars</th>
              <th>Qty</th>
              <th>UoM</th>
              <th>Rate</th>
              <th>Disc%</th>
              <th>Tax%</th>
              <th>Total</th>
              {globalEdit && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="10" className="center-text">
                  No items added
                </td>
              </tr>
            ) : (
              items.map((it, i) => (
                <tr key={it.id}>
                  <td>{i + 1}</td>

                  {[
                    "serviceCode",
                    "particulars",
                    "qty",
                    "uom",
                    "rate",
                    "disc",
                    "tax",
                  ].map((key) => (
                    <td key={key}>
                      {globalEdit ? (
                        <input
                          value={it[key]}
                          onChange={(e) =>
                            handleItemChange(it.id, key, e.target.value)
                          }
                        />
                      ) : (
                        it[key]
                      )}
                    </td>
                  ))}

                  <td>{calcTotal(it).toFixed(2)}</td>

                  {globalEdit && (
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteItem(it.id)}
                      >
                        ❌
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan={globalEdit ? "9" : "8"} className="total-label">
                <b>Total Value</b>
              </td>
              <td>
                <b>{totalValue.toFixed(2)}</b>
              </td>
            </tr>
          </tfoot>
        </table>

        {/* TERMS */}
        <div className="terms-section">
          <h3>TERMS & CONDITIONS</h3>

          {globalEdit ? (
            <textarea
              className="terms-textarea"
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
            />
          ) : (
            <pre className="terms-text">{terms}</pre>
          )}
        </div>
      </div>

      {submittedMsg && <div className="saved-message">{submittedMsg}</div>}
    </div>
  );
};

export default QuoteDetails;
