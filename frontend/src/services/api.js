const API = "http://localhost:5000/api";

export const saveActivity = async (data) => {
  await fetch(`${API}/activity/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
};
