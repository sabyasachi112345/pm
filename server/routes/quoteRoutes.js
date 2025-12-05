const express = require("express");
const router = express.Router();
const db = require("../db");

// Save quote to MySQL
router.post("/save", async (req, res) => {
  const { header, items, terms, totalValue } = req.body;

  try {
    // Insert main quote
    const quoteSql = `
      INSERT INTO quotes 
      (refNo, date, billTo, poNo, buyer, buyerContact, buyerEmail,
       vendorName, vendorAddress, vendorEmail, vendorGSTIN,
       consigneeName, consigneeAddress, consigneeEmail, consigneeGSTIN,
       terms, totalValue)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const quoteData = [
      header.refNo,
      header.date,
      header.billTo,
      header.poNo,
      header.buyer,
      header.buyerContact,
      header.buyerEmail,
      header.vendorName,
      header.vendorAddress,
      header.vendorEmail,
      header.vendorGSTIN,
      header.consigneeName,
      header.consigneeAddress,
      header.consigneeEmail,
      header.consigneeGSTIN,
      terms,
      totalValue
    ];

    const [quoteResult] = await db.execute(quoteSql, quoteData);
    const quoteId = quoteResult.insertId;

    // Insert each item
    const itemSql = `
      INSERT INTO quote_items
      (quoteId, serviceCode, particulars, qty, uom, rate, disc, tax, total)
      VALUES ?
    `;

    const itemValues = items.map(it => [
      quoteId,
      it.serviceCode,
      it.particulars,
      it.qty,
      it.uom,
      it.rate,
      it.disc,
      it.tax,
      (it.qty * it.rate * (1 - it.disc / 100)) * (1 + it.tax / 100)
    ]);

    if (itemValues.length > 0) {
      await db.query(itemSql, [itemValues]);
    }

    res.json({ success: true, message: "Quote saved successfully", quoteId });

  } catch (err) {
    console.error("DB Save Error:", err);
    res.status(500).json({ error: "Failed to save quote" });
  }
});

module.exports = router;
