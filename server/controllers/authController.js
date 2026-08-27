const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, findByEmail, findById, toPublic } = require("../models/User");
const { JWT_SECRET } = require("../middleware/authMiddleware");

function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

async function register(req, res) {
  try {
    const { name, email, password, phone, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email and password are required" });
    }
    if (findByEmail(email)) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const safeRole = role === "ADMIN" || role === "AUTHORITY" ? role : "CITIZEN";
    const user = createUser({ name, email, phone, passwordHash, role: safeRole });
    const token = signToken(user);
    res.status(201).json({ user: toPublic(user), token });
  } catch (err) {
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = findByEmail(email);
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: "Invalid email or password" });

    const token = signToken(user);
    res.json({ user: toPublic(user), token });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
}

function me(req, res) {
  const user = findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ user: toPublic(user) });
}

module.exports = { register, login, me };
