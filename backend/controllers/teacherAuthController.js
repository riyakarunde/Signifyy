import Teacher from "../models/Teacher.js";
import { logActivity } from "../utils/logActivity.js";

export const registerTeacher = async (req, res) => {
  const teacher = await Teacher.create(req.body);

  await logActivity({
    userId: teacher._id,
    userType: "teacher",
    action: "register",
    details: "Teacher registered",
    req
  });

  res.json({ message: "Teacher registered" });
};
