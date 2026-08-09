const crypto = require("crypto");
const User = require("../models/User");
const { getTelegramBotUsername } = require("../utils/sendTelegram");

const generateLinkToken = () => crypto.randomBytes(32).toString("hex");

const sanitizeContact = (contact) => ({
  _id: contact._id,
  name: contact.name,
  phone: contact.phone,
  telegramChatId: contact.telegramChatId || null,
});

// Add Contact
const addContact = async (req, res) => {
  try {
    const { name, phone } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    if (!req.user?.id) {
      return res.status(401).json({ message: "Please log in again" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const existingContact = user.emergencyContacts.find(
      (contact) => contact.phone === phone
    );

    if (existingContact) {
      return res.status(409).json({ message: "Contact already exists" });
    }

    user.emergencyContacts.push({ name, phone });

    await user.save();

    res.status(201).json({
      message: "Emergency Contact Added Successfully",
      contacts: user.emergencyContacts.map(sanitizeContact),
    });
  } catch (error) {
    console.error("Add contact error:", error.message);
    res.status(500).json({ message: "Unable to add emergency contact" });
  }
};

// Get Contacts
const getContacts = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.emergencyContacts.map(sanitizeContact));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate Telegram linking URL
const createTelegramLink = async (req, res) => {
  try {
    const { contactId } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contact = user.emergencyContacts.id(contactId);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    const token = generateLinkToken();
    const expires = new Date(Date.now() + 10 * 60 * 1000);

    contact.telegramLinkToken = token;
    contact.telegramLinkExpires = expires;
    await user.save();

    const botUsername = await getTelegramBotUsername();

    if (!botUsername) {
      return res.status(500).json({ message: "Unable to retrieve Telegram bot username" });
    }

    const telegramUrl = `https://t.me/${botUsername}?start=${token}`;

    res.json({ success: true, telegramUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Telegram status for a contact
const getTelegramStatus = async (req, res) => {
  try {
    const { contactId } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contact = user.emergencyContacts.id(contactId);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json({ connected: Boolean(contact.telegramChatId) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Disconnect Telegram from a contact
const disconnectTelegram = async (req, res) => {
  try {
    const { contactId } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contact = user.emergencyContacts.id(contactId);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    contact.telegramChatId = null;
    contact.telegramLinkToken = null;
    contact.telegramLinkExpires = null;
    await user.save();

    res.json({ success: true, message: "Telegram disconnected successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Contact
const updateContact = async (req, res) => {
  try {
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contact = user.emergencyContacts.id(req.params.contactId);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    const duplicate = user.emergencyContacts.find(
      (item) => item.phone === phone && item._id.toString() !== contact._id.toString()
    );

    if (duplicate) {
      return res.status(409).json({ message: "Another contact already uses this phone" });
    }

    contact.name = name;
    contact.phone = phone;

    await user.save();

    res.json({
      message: "Emergency Contact Updated Successfully",
      contact,
      contacts: user.emergencyContacts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Contact
const deleteContact = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contactIndex = user.emergencyContacts.findIndex(
      (contact) => contact._id.toString() === req.params.contactId
    );

    if (contactIndex === -1) {
      return res.status(404).json({ message: "Contact not found" });
    }

    user.emergencyContacts.splice(contactIndex, 1);

    await user.save();

    res.json({
      message: "Contact Deleted Successfully",
      contacts: user.emergencyContacts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addContact,
  getContacts,
  createTelegramLink,
  getTelegramStatus,
  disconnectTelegram,
  updateContact,
  deleteContact,
};