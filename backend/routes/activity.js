import express from "express";
import ActivityLog from "../models/ActivityLog.js";

const router = express.Router();

// POST log activity
router.post("/log", async (req, res) => {
  try {
    const { userId, firstName, lastName, email, role, feature } = req.body;
    if (!userId || !email || !feature) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const log = new ActivityLog({ userId, firstName, lastName, email, role, feature });
    await log.save();

    res.status(201).json({ message: "Activity logged" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
