import express from "express";
const router = express.Router();

// Example teacher route
router.get("/", (req, res) => {
  res.send("Teacher route working ✅");
});

export default router;