const express = require("express");
const jwt = require("jsonwebtoken");
const { jwtSecret, jwtExpire } = require("../config/jwtConfig");

const router = express.Router();

// Simulated users (in real apps, fetch from DB)
const users = [
  { id: 1, username: "admin", password: "admin123", role: "Admin" },
  { id: 2, username: "moderator", password: "mod123", role: "Moderator" },
  { id: 3, username: "user", password: "user123", role: "User" },
];

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const foundUser = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!foundUser) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const token = jwt.sign(
    { id: foundUser.id, username: foundUser.username, role: foundUser.role },
    jwtSecret,
    { expiresIn: jwtExpire }
  );

  res.json({
    message: "Login successful",
    user: { username: foundUser.username, role: foundUser.role },
    token,
  });
});

module.exports = router;
