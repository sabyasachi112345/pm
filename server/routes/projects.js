// routes/projects.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ==============================
// GET ALL PROJECTS
// ==============================
router.get("/", (req, res) => {
  db.query("SELECT * FROM projects ORDER BY id DESC", (err, rows) => {
    if (err) {
      console.log("GET ERROR:", err);
      return res.status(500).json({ error: "Failed to fetch projects" });
    }
    res.json(rows);
  });
});

// ==============================
// ADD NEW PROJECT
// ==============================
router.post("/", (req, res) => {
  const data = req.body;

  db.query("INSERT INTO projects SET ?", data, (err, result) => {
    if (err) {
      console.log("INSERT ERROR:", err);
      return res.status(500).json({ error: "Failed to add project" });
    }
    res.json({ id: result.insertId, ...data });
  });
});

// ==============================
// UPDATE PROJECT
// ==============================
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const data = req.body;

  db.query(
    "UPDATE projects SET ? WHERE id = ?",
    [data, id],
    (err, result) => {
      if (err) {
        console.log("UPDATE ERROR:", err);
        return res.status(500).json({ error: "Failed to update project" });
      }
      res.json({ id, ...data });
    }
  );
});

// ==============================
// DELETE PROJECT
// ==============================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM projects WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.log("DELETE ERROR:", err);
      return res.status(500).json({ error: "Failed to delete project" });
    }
    res.json({ success: true });
  });
});

module.exports = router;
