const express = require("express");
const { create, list, getById, remove } = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.post("/", create);
router.get("/", list);
router.get("/:id", getById);
router.delete("/:id", remove);

module.exports = router;
