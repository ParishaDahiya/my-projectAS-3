const express = require("express");
const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// 🧑 User-only route
router.get("/profile", verifyToken, authorizeRoles("User", "Admin", "Moderator"), (req, res) => {
  res.json({ message: `Welcome ${req.user.username}! This is your profile page.`, user: req.user });
});

// 🧑‍💼 Moderator-only route
router.get("/moderator", verifyToken, authorizeRoles("Moderator", "Admin"), (req, res) => {
  res.json({ message: `Hello Moderator ${req.user.username}! You can manage content.`, user: req.user });
});

// 👑 Admin-only route
router.get("/admin-dashboard", verifyToken, authorizeRoles("Admin"), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.username}! This is the admin dashboard.`, user: req.user });
});

module.exports = router;
