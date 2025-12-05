const express = require("express");
const router = express.Router();
const {
  saveWorkOrder,
  getAllWorkOrders,
} = require("../controllers/workController");

router.post("/save", saveWorkOrder);
router.get("/all", getAllWorkOrders);

module.exports = router;
