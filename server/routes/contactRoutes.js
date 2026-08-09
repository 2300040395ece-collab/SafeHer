const express = require("express");
const router = express.Router();

const {
  addContact,
  getContacts,
  createTelegramLink,
  getTelegramStatus,
  disconnectTelegram,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");

const protect = require("../middleware/authMiddleware");

router.post("/add", protect, addContact);
router.get("/", protect, getContacts);
router.post("/:contactId/telegram-link", protect, createTelegramLink);
router.get("/:contactId/telegram-status", protect, getTelegramStatus);
router.delete("/:contactId/telegram", protect, disconnectTelegram);
router.put("/:contactId", protect, updateContact);
router.delete("/:contactId", protect, deleteContact);

module.exports = router;