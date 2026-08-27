const express = require("express");
const { Notifications } = require("../models/Notification");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(protect);

router.get("/", (req, res) => {
  const notifications = Notifications.find((n) => n.userId === req.user.id).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json({ notifications });
});

router.patch("/:id/read", (req, res) => {
  const updated = Notifications.updateById(req.params.id, { read: true });
  if (!updated) return res.status(404).json({ message: "Notification not found" });
  res.json({ notification: updated });
});

module.exports = router;
