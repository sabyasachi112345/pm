const db = require("../db");

exports.saveWorkOrder = (req, res) => {
  const { header, items, terms, totalValue } = req.body;

  const sql = `
    INSERT INTO work_orders (header, items, terms, total_value)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [JSON.stringify(header), JSON.stringify(items), terms, totalValue],
    (err, result) => {
      if (err) {
        console.error("DB Insert Error:", err);
        return res.status(500).json({ message: "Failed to save work order" });
      }
      res.json({ message: "Work Order saved", id: result.insertId });
    }
  );
};

exports.getAllWorkOrders = (req, res) => {
  db.query("SELECT * FROM work_orders ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json({ message: "DB Error" });
    res.json(rows);
  });
};
