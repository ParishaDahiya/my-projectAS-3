const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/jwtConfig");

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Expect "Bearer <token>"

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded; // attach user info (id, username, role)
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
}

module.exports = verifyToken;
