import axios from "axios";

export const logActivity = async ({ userId, firstName, lastName, email, role, activity }) => {
  try {
    // Send request to backend to save
    await axios.post("http://localhost:5000/api/activity/log", {
      userId,
      firstName,
      lastName,
      email,
      role,
      feature: activity,
    });
  } catch (err) {
    console.error("Failed to log activity:", err);
  }
};
