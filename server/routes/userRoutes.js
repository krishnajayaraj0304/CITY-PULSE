const express = require("express");
const { findById, toPublic } = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:id", protect, (req, res) => {
  const user = findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ user: toPublic(user) });
});

module.exports = router;
