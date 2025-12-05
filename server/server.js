
// // server.js
// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2/promise");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // --- adjust DB credentials as needed ---
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Sabya@143",
//   database: "beneficiation",
// });

// // Auto-create tables (uses names that match your environment: work_orders + workorder_items)
// async function createTables() {
//   const stmts = [

//     // quotes
//     `CREATE TABLE IF NOT EXISTS quotes (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       refNo VARCHAR(255),
//       date VARCHAR(50),
//       billTo TEXT,
//       poNo VARCHAR(255),
//       buyer VARCHAR(255),
//       buyerContact VARCHAR(50),
//       buyerEmail VARCHAR(255),
//       vendorName VARCHAR(255),
//       vendorAddress TEXT,
//       vendorEmail VARCHAR(255),
//       vendorGSTIN VARCHAR(50),
//       consigneeName VARCHAR(255),
//       consigneeAddress TEXT,
//       consigneeEmail VARCHAR(255),
//       consigneeGSTIN VARCHAR(50),
//       terms LONGTEXT,
//       totalValue DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // quote_items
//     `CREATE TABLE IF NOT EXISTS quote_items (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       quoteId INT,
//       serviceCode VARCHAR(255),
//       particulars TEXT,
//       qty DECIMAL(12,2),
//       uom VARCHAR(50),
//       rate DECIMAL(15,2),
//       disc DECIMAL(8,2),
//       tax DECIMAL(8,2),
//       total DECIMAL(15,2),
//       FOREIGN KEY (quoteId) REFERENCES quotes(id) ON DELETE CASCADE
//     )`,

//     // work_orders (note underscore) — matches your earlier CREATE
//     `CREATE TABLE IF NOT EXISTS work_orders (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       refNo VARCHAR(255),
//       date VARCHAR(50),
//       billTo TEXT,
//       poNo VARCHAR(255),
//       buyer VARCHAR(255),
//       buyerContact VARCHAR(50),
//       buyerEmail VARCHAR(255),
//       vendorName VARCHAR(255),
//       vendorAddress TEXT,
//       vendorEmail VARCHAR(255),
//       vendorGSTIN VARCHAR(50),
//       consigneeName VARCHAR(255),
//       consigneeAddress TEXT,
//       consigneeEmail VARCHAR(255),
//       consigneeGSTIN VARCHAR(50),
//       terms LONGTEXT,
//       totalValue DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // workorder_items (references work_orders)
//     `CREATE TABLE IF NOT EXISTS workorder_items (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       workorderId INT,
//       serviceCode VARCHAR(255),
//       particulars TEXT,
//       qty DECIMAL(12,2),
//       uom VARCHAR(50),
//       rate DECIMAL(15,2),
//       disc DECIMAL(8,2),
//       tax DECIMAL(8,2),
//       total DECIMAL(15,2),
//       FOREIGN KEY (workorderId) REFERENCES work_orders(id) ON DELETE CASCADE
//     )`,
//   ];

//   for (const s of stmts) {
//     await db.execute(s);
//   }
//   console.log("✔️ Tables created/verified");
// }

// // ------------------ QUOTE SAVE ------------------
// app.post("/api/quote/save", async (req, res) => {
//   const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;

//   try {
//     const quoteSql = `
//       INSERT INTO quotes
//       (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
//        vendorName, vendorAddress, vendorEmail, vendorGSTIN,
//        consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
//        terms, totalValue)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const quoteData = [
//       header.refNo || null,
//       header.date || null,
//       header.billTo || null,
//       header.poNo || null,
//       header.buyer || null,
//       header.buyerContact || null,
//       header.buyerEmail || null,
//       header.vendorName || null,
//       header.vendorAddress || null,
//       header.vendorEmail || null,
//       header.vendorGSTIN || null,
//       header.consigneeName || null,
//       header.consigneeAddress || null,
//       header.consigneeEmail || null,
//       header.consigneeGSTIN || null,
//       terms || null,
//       totalValue || 0
//     ];

//     const [quoteResult] = await db.execute(quoteSql, quoteData);
//     const quoteId = quoteResult.insertId;

//     if (items && items.length > 0) {
//       const itemSql = `
//         INSERT INTO quote_items
//         (quoteId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
//         VALUES ?
//       `;
//       const itemValues = items.map(it => [
//         quoteId,
//         it.serviceCode || null,
//         it.particulars || null,
//         it.qty || 0,
//         it.uom || null,
//         it.rate || 0,
//         it.disc || 0,
//         it.tax || 0,
//         Number(((it.qty || 0) * (it.rate || 0) * (1 - (it.disc || 0)/100)) * (1 + (it.tax || 0)/100)).toFixed(2)
//       ]);
//       await db.query(itemSql, [itemValues]);
//     }

//     res.json({ success: true, quoteId });
//   } catch (err) {
//     console.error("Quote Save Error:", err);
//     res.status(500).json({ error: "Failed to save quote", detail: err.message });
//   }
// });

// // ------------------ WORKORDER SAVE ------------------
// // Important: uses work_orders + workorder_items to match your DB
// app.post("/api/workorder/save", async (req, res) => {
//   const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;

//   try {
//     const woSql = `
//       INSERT INTO work_orders
//       (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
//        vendorName, vendorAddress, vendorEmail, vendorGSTIN,
//        consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
//        terms, totalValue)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;

//     const woData = [
//       header.refNo || null,
//       header.date || null,
//       header.billTo || null,
//       header.poNo || null,
//       header.buyer || null,
//       header.buyerContact || null,
//       header.buyerEmail || null,
//       header.vendorName || null,
//       header.vendorAddress || null,
//       header.vendorEmail || null,
//       header.vendorGSTIN || null,
//       header.consigneeName || null,
//       header.consigneeAddress || null,
//       header.consigneeEmail || null,
//       header.consigneeGSTIN || null,
//       terms || null,
//       totalValue || 0
//     ];

//     const [result] = await db.execute(woSql, woData);
//     const workorderId = result.insertId;

//     if (items && items.length > 0) {
//       const woItemSql = `
//         INSERT INTO workorder_items
//         (workorderId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
//         VALUES ?
//       `;
//       const woItemValues = items.map(it => [
//         workorderId,
//         it.serviceCode || null,
//         it.particulars || null,
//         it.qty || 0,
//         it.uom || null,
//         it.rate || 0,
//         it.disc || 0,
//         it.tax || 0,
//         Number(((it.qty || 0) * (it.rate || 0) * (1 - (it.disc || 0)/100)) * (1 + (it.tax || 0)/100)).toFixed(2)
//       ]);
//       await db.query(woItemSql, [woItemValues]);
//     }

//     res.json({ success: true, workorderId });
//   } catch (err) {
//     console.error("Work Order Save Error:", err);
//     res.status(500).json({ error: "Failed to save work order", detail: err.message });
//   }
// });

// // ------------------ GET endpoints (optional but useful) ------------------
// app.get("/api/workorder/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     const [[header]] = await db.execute("SELECT * FROM work_orders WHERE id = ?", [id]);
//     const [items] = await db.execute("SELECT * FROM workorder_items WHERE workorderId = ?", [id]);
//     res.json({ header, items });
//   } catch (err) {
//     console.error("Get Workorder Error:", err);
//     res.status(500).json({ error: "Failed to fetch workorder" });
//   }
// });

// app.get("/api/quote/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     const [[header]] = await db.execute("SELECT * FROM quotes WHERE id = ?", [id]);
//     const [items] = await db.execute("SELECT * FROM quote_items WHERE quoteId = ?", [id]);
//     res.json({ header, items });
//   } catch (err) {
//     console.error("Get Quote Error:", err);
//     res.status(500).json({ error: "Failed to fetch quote" });
//   }
// });

// // Start server after ensuring tables exist
// createTables()
//   .then(() => {
//     app.listen(5000, () => console.log("Server running on port 5000"));
//   })
//   .catch(err => {
//     console.error("Failed to create tables:", err);
//     process.exit(1);
//   });





// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2/promise");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // --- DB connection ---
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Sabya@143",
//   database: "beneficiation",
// });

// // --- Auto-create tables ---
// async function createTables() {
//   const stmts = [
//     // Employees
//     `CREATE TABLE IF NOT EXISTS employees (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       name VARCHAR(255),
//       address TEXT,
//       phone VARCHAR(50),
//       email VARCHAR(255),
//       monthlySalary DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // DPR Reports
//     `CREATE TABLE IF NOT EXISTS dpr_reports (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       date DATE,
//       project VARCHAR(255),
//       progress INT,
//       description TEXT,
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // Quotes
//     `CREATE TABLE IF NOT EXISTS quotes (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       refNo VARCHAR(255),
//       date VARCHAR(50),
//       billTo TEXT,
//       poNo VARCHAR(255),
//       buyer VARCHAR(255),
//       buyerContact VARCHAR(50),
//       buyerEmail VARCHAR(255),
//       vendorName VARCHAR(255),
//       vendorAddress TEXT,
//       vendorEmail VARCHAR(255),
//       vendorGSTIN VARCHAR(50),
//       consigneeName VARCHAR(255),
//       consigneeAddress TEXT,
//       consigneeEmail VARCHAR(255),
//       consigneeGSTIN VARCHAR(50),
//       terms LONGTEXT,
//       totalValue DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // Quote Items
//     `CREATE TABLE IF NOT EXISTS quote_items (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       quoteId INT,
//       serviceCode VARCHAR(255),
//       particulars TEXT,
//       qty DECIMAL(12,2),
//       uom VARCHAR(50),
//       rate DECIMAL(15,2),
//       disc DECIMAL(8,2),
//       tax DECIMAL(8,2),
//       total DECIMAL(15,2),
//       FOREIGN KEY (quoteId) REFERENCES quotes(id) ON DELETE CASCADE
//     )`,

//     // Work Orders
//     `CREATE TABLE IF NOT EXISTS work_orders (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       refNo VARCHAR(255),
//       date VARCHAR(50),
//       billTo TEXT,
//       poNo VARCHAR(255),
//       buyer VARCHAR(255),
//       buyerContact VARCHAR(50),
//       buyerEmail VARCHAR(255),
//       vendorName VARCHAR(255),
//       vendorAddress TEXT,
//       vendorEmail VARCHAR(255),
//       vendorGSTIN VARCHAR(50),
//       consigneeName VARCHAR(255),
//       consigneeAddress TEXT,
//       consigneeEmail VARCHAR(255),
//       consigneeGSTIN VARCHAR(50),
//       terms LONGTEXT,
//       totalValue DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // Workorder Items
//     `CREATE TABLE IF NOT EXISTS workorder_items (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       workorderId INT,
//       serviceCode VARCHAR(255),
//       particulars TEXT,
//       qty DECIMAL(12,2),
//       uom VARCHAR(50),
//       rate DECIMAL(15,2),
//       disc DECIMAL(8,2),
//       tax DECIMAL(8,2),
//       total DECIMAL(15,2),
//       FOREIGN KEY (workorderId) REFERENCES work_orders(id) ON DELETE CASCADE
//     )`
//   ];

//   for (const s of stmts) {
//     await db.execute(s);
//   }
//   console.log("✔️ Tables created/verified");
// }

// // ------------------ EMPLOYEE APIs ------------------
// app.get("/api/employees", async (req, res) => {
//   try {
//     const [rows] = await db.execute("SELECT * FROM employees ORDER BY id DESC");
//     res.json(rows);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.post("/api/employees", async (req, res) => {
//   try {
//     const { name, address, phone, email, monthlySalary } = req.body;
//     const [result] = await db.execute(
//       `INSERT INTO employees (name,address,phone,email,monthlySalary) VALUES (?, ?, ?, ?, ?)`,
//       [name, address, phone, email, monthlySalary || 0]
//     );
//     const [[emp]] = await db.execute("SELECT * FROM employees WHERE id=?", [result.insertId]);
//     res.json(emp);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.put("/api/employees/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, address, phone, email, monthlySalary } = req.body;
//     await db.execute(
//       `UPDATE employees SET name=?, address=?, phone=?, email=?, monthlySalary=? WHERE id=?`,
//       [name, address, phone, email, monthlySalary || 0, id]
//     );
//     const [[emp]] = await db.execute("SELECT * FROM employees WHERE id=?", [id]);
//     res.json(emp);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.delete("/api/employees/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await db.execute("DELETE FROM employees WHERE id=?", [id]);
//     res.json({ success: true });
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// // ------------------ DPR APIs ------------------
// app.get("/api/dpr_reports", async (req, res) => {
//   try {
//     const [rows] = await db.execute("SELECT * FROM dpr_reports ORDER BY id DESC");
//     res.json(rows);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.post("/api/dpr_reports", async (req, res) => {
//   try {
//     const { date, project, progress, description } = req.body;
//     const [result] = await db.execute(
//       `INSERT INTO dpr_reports (date, project, progress, description) VALUES (?, ?, ?, ?)`,
//       [date, project, progress || 0, description || ""]
//     );
//     const [[report]] = await db.execute("SELECT * FROM dpr_reports WHERE id=?", [result.insertId]);
//     res.json(report);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.put("/api/dpr_reports/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { date, project, progress, description } = req.body;
//     await db.execute(
//       `UPDATE dpr_reports SET date=?, project=?, progress=?, description=? WHERE id=?`,
//       [date, project, progress || 0, description || "", id]
//     );
//     const [[report]] = await db.execute("SELECT * FROM dpr_reports WHERE id=?", [id]);
//     res.json(report);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.delete("/api/dpr_reports/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await db.execute("DELETE FROM dpr_reports WHERE id=?", [id]);
//     res.json({ success: true });
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// // ------------------ QUOTE APIs ------------------
// app.post("/api/quote/save", async (req, res) => {
//   const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;
//   try {
//     const quoteSql = `
//       INSERT INTO quotes
//       (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
//        vendorName, vendorAddress, vendorEmail, vendorGSTIN,
//        consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
//        terms, totalValue)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const quoteData = [
//       header.refNo || null,
//       header.date || null,
//       header.billTo || null,
//       header.poNo || null,
//       header.buyer || null,
//       header.buyerContact || null,
//       header.buyerEmail || null,
//       header.vendorName || null,
//       header.vendorAddress || null,
//       header.vendorEmail || null,
//       header.vendorGSTIN || null,
//       header.consigneeName || null,
//       header.consigneeAddress || null,
//       header.consigneeEmail || null,
//       header.consigneeGSTIN || null,
//       terms || null,
//       totalValue || 0
//     ];
//     const [quoteResult] = await db.execute(quoteSql, quoteData);
//     const quoteId = quoteResult.insertId;

//     if (items.length) {
//       const itemSql = `
//         INSERT INTO quote_items
//         (quoteId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
//         VALUES ?
//       `;
//       const itemValues = items.map(it => [
//         quoteId,
//         it.serviceCode || null,
//         it.particulars || null,
//         it.qty || 0,
//         it.uom || null,
//         it.rate || 0,
//         it.disc || 0,
//         it.tax || 0,
//         Number(((it.qty || 0)*(it.rate || 0)*(1-(it.disc||0)/100))*(1+(it.tax||0)/100)).toFixed(2)
//       ]);
//       await db.query(itemSql, [itemValues]);
//     }

//     res.json({ success: true, quoteId });
//   } catch (err) {
//     console.error("Quote Save Error:", err);
//     res.status(500).json({ error: "Failed to save quote", detail: err.message });
//   }
// });

// app.get("/api/quote/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     const [[header]] = await db.execute("SELECT * FROM quotes WHERE id = ?", [id]);
//     const [items] = await db.execute("SELECT * FROM quote_items WHERE quoteId = ?", [id]);
//     res.json({ header, items });
//   } catch (err) {
//     console.error("Get Quote Error:", err);
//     res.status(500).json({ error: "Failed to fetch quote" });
//   }
// });

// // ------------------ WORKORDER APIs ------------------
// app.post("/api/workorder/save", async (req, res) => {
//   const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;
//   try {
//     const woSql = `
//       INSERT INTO work_orders
//       (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
//        vendorName, vendorAddress, vendorEmail, vendorGSTIN,
//        consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
//        terms, totalValue)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const woData = [
//       header.refNo || null,
//       header.date || null,
//       header.billTo || null,
//       header.poNo || null,
//       header.buyer || null,
//       header.buyerContact || null,
//       header.buyerEmail || null,
//       header.vendorName || null,
//       header.vendorAddress || null,
//       header.vendorEmail || null,
//       header.vendorGSTIN || null,
//       header.consigneeName || null,
//       header.consigneeAddress || null,
//       header.consigneeEmail || null,
//       header.consigneeGSTIN || null,
//       terms || null,
//       totalValue || 0
//     ];
//     const [result] = await db.execute(woSql, woData);
//     const workorderId = result.insertId;

//     if (items.length) {
//       const woItemSql = `
//         INSERT INTO workorder_items
//         (workorderId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
//         VALUES ?
//       `;
//       const woItemValues = items.map(it => [
//         workorderId,
//         it.serviceCode || null,
//         it.particulars || null,
//         it.qty || 0,
//         it.uom || null,
//         it.rate || 0,
//         it.disc || 0,
//         it.tax || 0,
//         Number(((it.qty||0)*(it.rate||0)*(1-(it.disc||0)/100))*(1+(it.tax||0)/100)).toFixed(2)
//       ]);
//       await db.query(woItemSql, [woItemValues]);
//     }

//     res.json({ success: true, workorderId });
//   } catch (err) {
//     console.error("Work Order Save Error:", err);
//     res.status(500).json({ error: "Failed to save work order", detail: err.message });
//   }
// });

// app.get("/api/workorder/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     const [[header]] = await db.execute("SELECT * FROM work_orders WHERE id = ?", [id]);
//     const [items] = await db.execute("SELECT * FROM workorder_items WHERE workorderId = ?", [id]);
//     res.json({ header, items });
//   } catch (err) {
//     console.error("Get Workorder Error:", err);
//     res.status(500).json({ error: "Failed to fetch workorder" });
//   }
// });

// // --- Start server ---
// createTables()
//   .then(() => app.listen(5000, () => console.log("Server running on port 5000")))
//   .catch(err => {
//     console.error("Failed to create tables:", err);
//     process.exit(1);
//   });




// // server.js
// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2/promise");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // --- DB connection ---
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Sabya@143",
//   database: "beneficiation",
// });

// // --- Auto-create tables ---
// async function createTables() {
//   const stmts = [
//     // Employees
//     `CREATE TABLE IF NOT EXISTS employees (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       name VARCHAR(255),
//       address TEXT,
//       phone VARCHAR(50),
//       email VARCHAR(255),
//       monthlySalary DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // DPR Reports
//     `CREATE TABLE IF NOT EXISTS dpr_reports (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       date DATE,
//       project VARCHAR(255),
//       progress INT,
//       description TEXT,
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // Quotes
//     `CREATE TABLE IF NOT EXISTS quotes (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       refNo VARCHAR(255),
//       date VARCHAR(50),
//       billTo TEXT,
//       poNo VARCHAR(255),
//       buyer VARCHAR(255),
//       buyerContact VARCHAR(50),
//       buyerEmail VARCHAR(255),
//       vendorName VARCHAR(255),
//       vendorAddress TEXT,
//       vendorEmail VARCHAR(255),
//       vendorGSTIN VARCHAR(50),
//       consigneeName VARCHAR(255),
//       consigneeAddress TEXT,
//       consigneeEmail VARCHAR(255),
//       consigneeGSTIN VARCHAR(50),
//       terms LONGTEXT,
//       totalValue DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // Quote Items
//     `CREATE TABLE IF NOT EXISTS quote_items (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       quoteId INT,
//       serviceCode VARCHAR(255),
//       particulars TEXT,
//       qty DECIMAL(12,2),
//       uom VARCHAR(50),
//       rate DECIMAL(15,2),
//       disc DECIMAL(8,2),
//       tax DECIMAL(8,2),
//       total DECIMAL(15,2),
//       FOREIGN KEY (quoteId) REFERENCES quotes(id) ON DELETE CASCADE
//     )`,

//     // Work Orders
//     `CREATE TABLE IF NOT EXISTS work_orders (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       refNo VARCHAR(255),
//       date VARCHAR(50),
//       billTo TEXT,
//       poNo VARCHAR(255),
//       buyer VARCHAR(255),
//       buyerContact VARCHAR(50),
//       buyerEmail VARCHAR(255),
//       vendorName VARCHAR(255),
//       vendorAddress TEXT,
//       vendorEmail VARCHAR(255),
//       vendorGSTIN VARCHAR(50),
//       consigneeName VARCHAR(255),
//       consigneeAddress TEXT,
//       consigneeEmail VARCHAR(255),
//       consigneeGSTIN VARCHAR(50),
//       terms LONGTEXT,
//       totalValue DECIMAL(15,2),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`,

//     // Workorder Items
//     `CREATE TABLE IF NOT EXISTS workorder_items (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       workorderId INT,
//       serviceCode VARCHAR(255),
//       particulars TEXT,
//       qty DECIMAL(12,2),
//       uom VARCHAR(50),
//       rate DECIMAL(15,2),
//       disc DECIMAL(8,2),
//       tax DECIMAL(8,2),
//       total DECIMAL(15,2),
//       FOREIGN KEY (workorderId) REFERENCES work_orders(id) ON DELETE CASCADE
//     )`,

//     // ProjectManager Table
//     `CREATE TABLE IF NOT EXISTS projectmanager (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       projectName VARCHAR(255),
//       status VARCHAR(50),
//       client VARCHAR(255),
//       manager VARCHAR(255),
//       location VARCHAR(255),
//       value DECIMAL(15,2),
//       quoteStep VARCHAR(255),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )`
//   ];

//   for (const s of stmts) {
//     await db.execute(s);
//   }
//   console.log("✔️ Tables created/verified");
// }

// // ------------------ EMPLOYEE APIs ------------------
// app.get("/api/employees", async (req, res) => {
//   try {
//     const [rows] = await db.execute("SELECT * FROM employees ORDER BY id DESC");
//     res.json(rows);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.post("/api/employees", async (req, res) => {
//   try {
//     const { name, address, phone, email, monthlySalary } = req.body;
//     const [result] = await db.execute(
//       `INSERT INTO employees (name,address,phone,email,monthlySalary) VALUES (?, ?, ?, ?, ?)`,
//       [name, address, phone, email, monthlySalary || 0]
//     );
//     const [[emp]] = await db.execute("SELECT * FROM employees WHERE id=?", [result.insertId]);
//     res.json(emp);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.put("/api/employees/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, address, phone, email, monthlySalary } = req.body;
//     await db.execute(
//       `UPDATE employees SET name=?, address=?, phone=?, email=?, monthlySalary=? WHERE id=?`,
//       [name, address, phone, email, monthlySalary || 0, id]
//     );
//     const [[emp]] = await db.execute("SELECT * FROM employees WHERE id=?", [id]);
//     res.json(emp);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.delete("/api/employees/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await db.execute("DELETE FROM employees WHERE id=?", [id]);
//     res.json({ success: true });
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// // ------------------ DPR APIs ------------------
// app.get("/api/dpr_reports", async (req, res) => {
//   try {
//     const [rows] = await db.execute("SELECT * FROM dpr_reports ORDER BY id DESC");
//     res.json(rows);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.post("/api/dpr_reports", async (req, res) => {
//   try {
//     const { date, project, progress, description } = req.body;
//     const [result] = await db.execute(
//       `INSERT INTO dpr_reports (date, project, progress, description) VALUES (?, ?, ?, ?)`,
//       [date, project, progress || 0, description || ""]
//     );
//     const [[report]] = await db.execute("SELECT * FROM dpr_reports WHERE id=?", [result.insertId]);
//     res.json(report);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.put("/api/dpr_reports/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { date, project, progress, description } = req.body;
//     await db.execute(
//       `UPDATE dpr_reports SET date=?, project=?, progress=?, description=? WHERE id=?`,
//       [date, project, progress || 0, description || "", id]
//     );
//     const [[report]] = await db.execute("SELECT * FROM dpr_reports WHERE id=?", [id]);
//     res.json(report);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.delete("/api/dpr_reports/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await db.execute("DELETE FROM dpr_reports WHERE id=?", [id]);
//     res.json({ success: true });
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// // ------------------ QUOTE APIs ------------------
// app.post("/api/quote/save", async (req, res) => {
//   const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;
//   try {
//     const quoteSql = `
//       INSERT INTO quotes
//       (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
//        vendorName, vendorAddress, vendorEmail, vendorGSTIN,
//        consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
//        terms, totalValue)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const quoteData = [
//       header.refNo || null,
//       header.date || null,
//       header.billTo || null,
//       header.poNo || null,
//       header.buyer || null,
//       header.buyerContact || null,
//       header.buyerEmail || null,
//       header.vendorName || null,
//       header.vendorAddress || null,
//       header.vendorEmail || null,
//       header.vendorGSTIN || null,
//       header.consigneeName || null,
//       header.consigneeAddress || null,
//       header.consigneeEmail || null,
//       header.consigneeGSTIN || null,
//       terms || null,
//       totalValue || 0
//     ];
//     const [quoteResult] = await db.execute(quoteSql, quoteData);
//     const quoteId = quoteResult.insertId;

//     if (items.length) {
//       const itemSql = `
//         INSERT INTO quote_items
//         (quoteId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
//         VALUES ?
//       `;
//       const itemValues = items.map(it => [
//         quoteId,
//         it.serviceCode || null,
//         it.particulars || null,
//         it.qty || 0,
//         it.uom || null,
//         it.rate || 0,
//         it.disc || 0,
//         it.tax || 0,
//         Number(((it.qty || 0)*(it.rate || 0)*(1-(it.disc||0)/100))*(1+(it.tax||0)/100)).toFixed(2)
//       ]);
//       await db.query(itemSql, [itemValues]);
//     }

//     res.json({ success: true, quoteId });
//   } catch (err) {
//     console.error("Quote Save Error:", err);
//     res.status(500).json({ error: "Failed to save quote", detail: err.message });
//   }
// });

// app.get("/api/quote/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     const [[header]] = await db.execute("SELECT * FROM quotes WHERE id = ?", [id]);
//     const [items] = await db.execute("SELECT * FROM quote_items WHERE quoteId = ?", [id]);
//     res.json({ header, items });
//   } catch (err) {
//     console.error("Get Quote Error:", err);
//     res.status(500).json({ error: "Failed to fetch quote" });
//   }
// });

// // ------------------ WORKORDER APIs ------------------
// app.post("/api/workorder/save", async (req, res) => {
//   const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;
//   try {
//     const woSql = `
//       INSERT INTO work_orders
//       (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
//        vendorName, vendorAddress, vendorEmail, vendorGSTIN,
//        consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
//        terms, totalValue)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const woData = [
//       header.refNo || null,
//       header.date || null,
//       header.billTo || null,
//       header.poNo || null,
//       header.buyer || null,
//       header.buyerContact || null,
//       header.buyerEmail || null,
//       header.vendorName || null,
//       header.vendorAddress || null,
//       header.vendorEmail || null,
//       header.vendorGSTIN || null,
//       header.consigneeName || null,
//       header.consigneeAddress || null,
//       header.consigneeEmail || null,
//       header.consigneeGSTIN || null,
//       terms || null,
//       totalValue || 0
//     ];
//     const [result] = await db.execute(woSql, woData);
//     const workorderId = result.insertId;

//     if (items.length) {
//       const woItemSql = `
//         INSERT INTO workorder_items
//         (workorderId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
//         VALUES ?
//       `;
//       const woItemValues = items.map(it => [
//         workorderId,
//         it.serviceCode || null,
//         it.particulars || null,
//         it.qty || 0,
//         it.uom || null,
//         it.rate || 0,
//         it.disc || 0,
//         it.tax || 0,
//         Number(((it.qty||0)*(it.rate||0)*(1-(it.disc||0)/100))*(1+(it.tax||0)/100)).toFixed(2)
//       ]);
//       await db.query(woItemSql, [woItemValues]);
//     }

//     res.json({ success: true, workorderId });
//   } catch (err) {
//     console.error("Work Order Save Error:", err);
//     res.status(500).json({ error: "Failed to save work order", detail: err.message });
//   }
// });

// app.get("/api/workorder/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     const [[header]] = await db.execute("SELECT * FROM work_orders WHERE id = ?", [id]);
//     const [items] = await db.execute("SELECT * FROM workorder_items WHERE workorderId = ?", [id]);
//     res.json({ header, items });
//   } catch (err) {
//     console.error("Get Workorder Error:", err);
//     res.status(500).json({ error: "Failed to fetch workorder" });
//   }
// });

// // ------------------ PROJECT APIs ------------------
// app.get("/api/projects", async (req, res) => {
//   try {
//     const [rows] = await db.execute("SELECT * FROM projectmanager ORDER BY id DESC");
//     res.json(rows);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.post("/api/projects", async (req, res) => {
//   try {
//     const { projectName, status, client, manager, location, value, quoteStep } = req.body;
//     const [result] = await db.execute(
//       `INSERT INTO projectmanager 
//       (projectName, status, client, manager, location, value, quoteStep) 
//       VALUES (?, ?, ?, ?, ?, ?, ?)`,
//       [projectName, status, client, manager, location, value || 0, quoteStep]
//     );
//     const [[project]] = await db.execute("SELECT * FROM projectmanager WHERE id=?", [result.insertId]);
//     res.json(project);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.put("/api/projects/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { projectName, status, client, manager, location, value, quoteStep } = req.body;
//     await db.execute(
//       `UPDATE projectmanager SET projectName=?, status=?, client=?, manager=?, location=?, value=?, quoteStep=? WHERE id=?`,
//       [projectName, status, client, manager, location, value || 0, quoteStep, id]
//     );
//     const [[project]] = await db.execute("SELECT * FROM projectmanager WHERE id=?", [id]);
//     res.json(project);
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// app.delete("/api/projects/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     await db.execute("DELETE FROM projectmanager WHERE id=?", [id]);
//     res.json({ success: true });
//   } catch (err) { res.status(500).json({ error: err.message }); }
// });

// // --- Start server ---
// createTables()
//   .then(() => app.listen(5000, () => console.log("Server running on port 5000")))
//   .catch(err => {
//     console.error("Failed to create tables:", err);
//     process.exit(1);
//   });







// server.js
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());

// --- DB connection ---
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Sabya@143",
  database: "beneficiation",
});

// --- Auto-create tables ---
async function createTables() {
  const stmts = [
    // Employees
    `CREATE TABLE IF NOT EXISTS employees (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      address TEXT,
      phone VARCHAR(50),
      email VARCHAR(255),
      monthlySalary DECIMAL(15,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // DPR Reports
    `CREATE TABLE IF NOT EXISTS dpr_reports (
      id INT AUTO_INCREMENT PRIMARY KEY,
      date DATE,
      project VARCHAR(255),
      progress INT,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // Quotes
    `CREATE TABLE IF NOT EXISTS quotes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      refNo VARCHAR(255),
      date VARCHAR(50),
      billTo TEXT,
      poNo VARCHAR(255),
      buyer VARCHAR(255),
      buyerContact VARCHAR(50),
      buyerEmail VARCHAR(255),
      vendorName VARCHAR(255),
      vendorAddress TEXT,
      vendorEmail VARCHAR(255),
      vendorGSTIN VARCHAR(50),
      consigneeName VARCHAR(255),
      consigneeAddress TEXT,
      consigneeEmail VARCHAR(255),
      consigneeGSTIN VARCHAR(50),
      terms LONGTEXT,
      totalValue DECIMAL(15,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // Quote Items
    `CREATE TABLE IF NOT EXISTS quote_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      quoteId INT,
      serviceCode VARCHAR(255),
      particulars TEXT,
      qty DECIMAL(12,2),
      uom VARCHAR(50),
      rate DECIMAL(15,2),
      disc DECIMAL(8,2),
      tax DECIMAL(8,2),
      total DECIMAL(15,2),
      FOREIGN KEY (quoteId) REFERENCES quotes(id) ON DELETE CASCADE
    )`,

    // Work Orders
    `CREATE TABLE IF NOT EXISTS work_orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      refNo VARCHAR(255),
      date VARCHAR(50),
      billTo TEXT,
      poNo VARCHAR(255),
      buyer VARCHAR(255),
      buyerContact VARCHAR(50),
      buyerEmail VARCHAR(255),
      vendorName VARCHAR(255),
      vendorAddress TEXT,
      vendorEmail VARCHAR(255),
      vendorGSTIN VARCHAR(50),
      consigneeName VARCHAR(255),
      consigneeAddress TEXT,
      consigneeEmail VARCHAR(255),
      consigneeGSTIN VARCHAR(50),
      terms LONGTEXT,
      totalValue DECIMAL(15,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // Workorder Items
    `CREATE TABLE IF NOT EXISTS workorder_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      workorderId INT,
      serviceCode VARCHAR(255),
      particulars TEXT,
      qty DECIMAL(12,2),
      uom VARCHAR(50),
      rate DECIMAL(15,2),
      disc DECIMAL(8,2),
      tax DECIMAL(8,2),
      total DECIMAL(15,2),
      FOREIGN KEY (workorderId) REFERENCES work_orders(id) ON DELETE CASCADE
    )`,

    // Project Manager
    `CREATE TABLE IF NOT EXISTS projectmanager (
      id INT AUTO_INCREMENT PRIMARY KEY,
      projectName VARCHAR(255),
      status VARCHAR(50),
      client VARCHAR(255),
      manager VARCHAR(255),
      location VARCHAR(255),
      value DECIMAL(15,2),
      quoteStep VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // Execution
    `CREATE TABLE IF NOT EXISTS execution (
      id INT AUTO_INCREMENT PRIMARY KEY,
      projectName VARCHAR(255),
      status VARCHAR(50),
      quoteStep VARCHAR(255),
      client VARCHAR(255),
      manager VARCHAR(255),
      location VARCHAR(255),
      value DECIMAL(15,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  ];

  for (const s of stmts) await db.execute(s);
  console.log("✔️ Tables created/verified");
}

// ================= EMPLOYEES =================
app.get("/api/employees", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM employees ORDER BY id DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/employees", async (req, res) => {
  try {
    const { name, address, phone, email, monthlySalary } = req.body;
    const [result] = await db.execute(
      `INSERT INTO employees (name,address,phone,email,monthlySalary) VALUES (?, ?, ?, ?, ?)`,
      [name, address, phone, email, monthlySalary || 0]
    );
    const [[emp]] = await db.execute("SELECT * FROM employees WHERE id=?", [result.insertId]);
    res.json(emp);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put("/api/employees/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, phone, email, monthlySalary } = req.body;
    await db.execute(
      `UPDATE employees SET name=?, address=?, phone=?, email=?, monthlySalary=? WHERE id=?`,
      [name, address, phone, email, monthlySalary || 0, id]
    );
    const [[emp]] = await db.execute("SELECT * FROM employees WHERE id=?", [id]);
    res.json(emp);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/employees/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute("DELETE FROM employees WHERE id=?", [id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ================= DPR REPORTS =================
app.get("/api/dpr_reports", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM dpr_reports ORDER BY id DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/dpr_reports", async (req, res) => {
  try {
    const { date, project, progress, description } = req.body;
    const [result] = await db.execute(
      `INSERT INTO dpr_reports (date, project, progress, description) VALUES (?, ?, ?, ?)`,
      [date, project, progress || 0, description || ""]
    );
    const [[report]] = await db.execute("SELECT * FROM dpr_reports WHERE id=?", [result.insertId]);
    res.json(report);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put("/api/dpr_reports/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { date, project, progress, description } = req.body;
    await db.execute(
      `UPDATE dpr_reports SET date=?, project=?, progress=?, description=? WHERE id=?`,
      [date, project, progress || 0, description || "", id]
    );
    const [[report]] = await db.execute("SELECT * FROM dpr_reports WHERE id=?", [id]);
    res.json(report);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/dpr_reports/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute("DELETE FROM dpr_reports WHERE id=?", [id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ================= QUOTES =================
app.post("/api/quote/save", async (req, res) => {
  const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;
  try {
    const quoteSql = `
      INSERT INTO quotes
      (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
       vendorName, vendorAddress, vendorEmail, vendorGSTIN,
       consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
       terms, totalValue)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const quoteData = [
      header.refNo || null,
      header.date || null,
      header.billTo || null,
      header.poNo || null,
      header.buyer || null,
      header.buyerContact || null,
      header.buyerEmail || null,
      header.vendorName || null,
      header.vendorAddress || null,
      header.vendorEmail || null,
      header.vendorGSTIN || null,
      header.consigneeName || null,
      header.consigneeAddress || null,
      header.consigneeEmail || null,
      header.consigneeGSTIN || null,
      terms || null,
      totalValue || 0
    ];
    const [quoteResult] = await db.execute(quoteSql, quoteData);
    const quoteId = quoteResult.insertId;

    if (items.length) {
      const itemSql = `
        INSERT INTO quote_items
        (quoteId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
        VALUES ?
      `;
      const itemValues = items.map(it => [
        quoteId,
        it.serviceCode || null,
        it.particulars || null,
        it.qty || 0,
        it.uom || null,
        it.rate || 0,
        it.disc || 0,
        it.tax || 0,
        Number(((it.qty || 0)*(it.rate || 0)*(1-(it.disc||0)/100))*(1+(it.tax||0)/100)).toFixed(2)
      ]);
      await db.query(itemSql, [itemValues]);
    }

    res.json({ success: true, quoteId });
  } catch (err) {
    console.error("Quote Save Error:", err);
    res.status(500).json({ error: "Failed to save quote", detail: err.message });
  }
});

app.get("/api/quote/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [[header]] = await db.execute("SELECT * FROM quotes WHERE id = ?", [id]);
    const [items] = await db.execute("SELECT * FROM quote_items WHERE quoteId = ?", [id]);
    res.json({ header, items });
  } catch (err) {
    console.error("Get Quote Error:", err);
    res.status(500).json({ error: "Failed to fetch quote" });
  }
});

// ================= WORKORDERS =================
app.post("/api/workorder/save", async (req, res) => {
  const { header = {}, items = [], terms = "", totalValue = 0 } = req.body;
  try {
    const woSql = `
      INSERT INTO work_orders
      (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
       vendorName, vendorAddress, vendorEmail, vendorGSTIN,
       consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
       terms, totalValue)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const woData = [
      header.refNo || null,
      header.date || null,
      header.billTo || null,
      header.poNo || null,
      header.buyer || null,
      header.buyerContact || null,
      header.buyerEmail || null,
      header.vendorName || null,
      header.vendorAddress || null,
      header.vendorEmail || null,
      header.vendorGSTIN || null,
      header.consigneeName || null,
      header.consigneeAddress || null,
      header.consigneeEmail || null,
      header.consigneeGSTIN || null,
      terms || null,
      totalValue || 0
    ];
    const [result] = await db.execute(woSql, woData);
    const workorderId = result.insertId;

    if (items.length) {
      const woItemSql = `
        INSERT INTO workorder_items
        (workorderId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
        VALUES ?
      `;
      const woItemValues = items.map(it => [
        workorderId,
        it.serviceCode || null,
        it.particulars || null,
        it.qty || 0,
        it.uom || null,
        it.rate || 0,
        it.disc || 0,
        it.tax || 0,
        Number(((it.qty||0)*(it.rate||0)*(1-(it.disc||0)/100))*(1+(it.tax||0)/100)).toFixed(2)
      ]);
      await db.query(woItemSql, [woItemValues]);
    }

    res.json({ success: true, workorderId });
  } catch (err) {
    console.error("Work Order Save Error:", err);
    res.status(500).json({ error: "Failed to save work order", detail: err.message });
  }
});

app.get("/api/workorder/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [[header]] = await db.execute("SELECT * FROM work_orders WHERE id = ?", [id]);
    const [items] = await db.execute("SELECT * FROM workorder_items WHERE workorderId = ?", [id]);
    res.json({ header, items });
  } catch (err) {
    console.error("Get Workorder Error:", err);
    res.status(500).json({ error: "Failed to fetch workorder" });
  }
});

// ================= PROJECTS =================
app.get("/api/projects", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM projectmanager ORDER BY id DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/projects", async (req, res) => {
  try {
    const { projectName, status, client, manager, location, value, quoteStep } = req.body;
    const [result] = await db.execute(
      `INSERT INTO projectmanager 
      (projectName, status, client, manager, location, value, quoteStep) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [projectName, status, client, manager, location, value || 0, quoteStep]
    );
    const [[project]] = await db.execute("SELECT * FROM projectmanager WHERE id=?", [result.insertId]);
    res.json(project);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { projectName, status, client, manager, location, value, quoteStep } = req.body;
    await db.execute(
      `UPDATE projectmanager SET projectName=?, status=?, client=?, manager=?, location=?, value=?, quoteStep=? WHERE id=?`,
      [projectName, status, client, manager, location, value || 0, quoteStep, id]
    );
    const [[project]] = await db.execute("SELECT * FROM projectmanager WHERE id=?", [id]);
    res.json(project);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute("DELETE FROM projectmanager WHERE id=?", [id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ================= EXECUTION =================
app.get("/api/execution", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM execution ORDER BY id DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/execution", async (req, res) => {
  try {
    const { projectName, status, quoteStep, client, manager, location, value } = req.body;
    const [result] = await db.execute(
      `INSERT INTO execution (projectName,status,quoteStep,client,manager,location,value)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [projectName, status, quoteStep, client, manager, location, value || 0]
    );
    const [[record]] = await db.execute("SELECT * FROM execution WHERE id=?", [result.insertId]);
    res.json(record);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- Start server ---
createTables()
  .then(() => app.listen(5000, () => console.log("Server running on port 5000")))
  .catch(err => {
    console.error("Failed to create tables:", err);
    process.exit(1);
  });
