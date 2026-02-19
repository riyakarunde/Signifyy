import express from "express";
import Activity from "../models/Activity.js";

const router = express.Router();

/* ================= GET ALL ACTIVITIES ================= */
router.get("/activities", async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch activities" });
  }
});

/* ================= FILTER BY EMAIL ================= */
router.get("/activities/:email", async (req, res) => {
  try {
    const activities = await Activity.find({
      email: req.params.email,
    }).sort({ createdAt: -1 });

    res.json(activities);
  } catch {
    res.status(500).json({ message: "Failed to fetch user activity" });
  }
});

export default router;
