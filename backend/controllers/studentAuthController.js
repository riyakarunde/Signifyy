import Student from "../models/Student.js";
import { logActivity } from "../utils/logActivity.js";

export const loginStudent = async (req, res) => {
  const student = await Student.findOne({ email: req.body.email });

  await logActivity({
    userId: student._id,
    userType: "student",
    action: "login",
    details: "Student logged in",
    req
  });

  res.json({ message: "Student logged in" });
};
