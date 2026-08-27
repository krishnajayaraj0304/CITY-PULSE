const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "citypulse_dev_secret_change_me";

function protect(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, role, email }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || (req.user.role !== "ADMIN" && req.user.role !== "AUTHORITY")) {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
}

module.exports = { protect, requireAdmin, JWT_SECRET };
