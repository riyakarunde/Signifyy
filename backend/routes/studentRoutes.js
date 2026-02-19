import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/notices", (req, res) => {
  db.query("SELECT * FROM notices ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

export default router;