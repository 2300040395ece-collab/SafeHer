const express = require("express");
const router = express.Router();

const {
  sendAlert,
  getAlertHistory,
} = require("../controllers/alertController");

const protect = require("../middleware/authMiddleware");

router.post("/send", protect, sendAlert);
router.get("/history", protect, getAlertHistory);

module.exports = router;