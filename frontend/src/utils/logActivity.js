// frontend/src/utils/logActivity.js

export const logActivity = async ({
  user,
  feature,
  action,
  inputData = "",
  outputData = "",
  language = "",
}) => {
  if (!user?.email) return;

  try {
    await fetch("http://localhost:5000/api/activity/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentEmail: user.email,
        studentName: `${user.firstName} ${user.lastName}`,
        email: user.email,
        role: user.role || "student",
        user: user._id,

        activityType: feature.toUpperCase(),
        activityData: outputData || inputData,

        feature,
        action,
        language,
        sign: "N/A",
      }),
    });
  } catch (err) {
    console.error("Activity log failed", err);
  }
};
