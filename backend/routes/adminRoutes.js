import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = express.Router();

/* ================= ADMIN AUTH MIDDLEWARE ================= */
const adminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");

    // Admin token is created with id = "admin"
    if (decoded.id !== "admin") {
      return res.status(403).json({ message: "Admin only access" });
    }

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/* ================= GET ALL USERS ================= */
router.get("/users", adminAuth, async (req, res) => {
  const users = await User.find(
    { role: { $in: ["student", "teacher"] } },
    "-password"
  );
  res.json(users);
});

/* ================= CREATE USER ================= */
router.post("/users", adminAuth, async (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;

  if (!firstName || !email || !password || !role) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    lastName,
    email,
    password: hashed,
    role,
  });

  res.json({ message: "User created", user });
});

/* ================= UPDATE USER ================= */
router.put("/users/:id", adminAuth, async (req, res) => {
  const { firstName, lastName, role } = req.body;

  await User.findByIdAndUpdate(req.params.id, {
    firstName,
    lastName,
    role,
  });

  res.json({ message: "User updated" });
});

/* ================= DELETE USER ================= */
router.delete("/users/:id", adminAuth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

/* ================= ANALYTICS ================= */
router.get("/analytics", adminAuth, async (req, res) => {
  const totalUsers = await User.countDocuments();
  const students = await User.countDocuments({ role: "student" });
  const teachers = await User.countDocuments({ role: "teacher" });

  res.json({
    totalUsers,
    students,
    teachers,
  });
});

export default router;
