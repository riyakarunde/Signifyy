export const login = (req, res) => {
  // 1️⃣ Get email & password from frontend
  const { email, password } = req.body;

  // 2️⃣ Query MySQL to find user
  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], (err, result) => {

    // 3️⃣ Database error
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    // 4️⃣ No user found
    if (result.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    // 5️⃣ User exists
    const user = result[0];

    // 6️⃣ Password check
    if (user.password !== password) {
      return res.status(401).json({ message: "Wrong password" });
    }

    // 7️⃣ SUCCESS → Send role to frontend
    res.json({
      message: "Login successful",
      role: user.role
    });
  });
};