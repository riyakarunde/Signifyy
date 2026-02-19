import express from "express";
import StudentActivity from "../models/StudentActivity.js";

const router = express.Router();

/* ================= SAVE ACTIVITY ================= */
router.post("/save", async (req, res) => {
  try {
    const activity = await StudentActivity.create(req.body);
    res.json({ message: "Activity saved successfully", activity });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= GET HISTORY BY EMAIL ================= */
router.get("/:email", async (req, res) => {
  try {
    const data = await StudentActivity.find({
      studentEmail: req.params.email,
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
