const express = require("express");
const { list, getById, support, updateStatus } = require("../controllers/incidentController");
const { protect, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, list);
router.get("/:id", protect, getById);
router.post("/:id/support", protect, support);
router.patch("/:id/status", protect, requireAdmin, updateStatus);

module.exports = router;
