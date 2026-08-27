const express = require("express");
const { dashboard, hotspots, duplicates, recurring, analytics, mergeIncidents } = require("../controllers/adminController");
const { protect, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, requireAdmin);
router.get("/dashboard", dashboard);
router.get("/hotspots", hotspots);
router.get("/duplicates", duplicates);
router.get("/recurring", recurring);
router.get("/analytics", analytics);
router.post("/merge", mergeIncidents);

module.exports = router;
