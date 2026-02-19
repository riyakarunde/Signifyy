import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
};

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password, role, phone, state, district } = req.body;

    if (!firstName || !email || !password || !role) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    if (!["student", "teacher"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const newUser = new User({ firstName, lastName, email, password, role, phone, state, district });
    await newUser.save();

    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password, secret } = req.body;

    // ---------- ADMIN LOGIN ----------
    if (secret === "riya2003") {
      return res.status(200).json({
        message: "Admin login successful",
        user: { role: "admin", name: "Admin" },
        token: generateToken("admin"),
      });
    }

    // ---------- FIND USER ----------
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    // ---------- TEACHER LOGIN ----------
    if (user.role === "teacher" && secret !== "T2026") {
      return res.status(403).json({ message: "Invalid secret code for teacher" });
    }

    // ---------- STUDENT & TEACHER PASSWORD CHECK ----------
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    const token = generateToken(user._id);

    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role },
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
