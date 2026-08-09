const Alert = require("../models/Alert");
const User = require("../models/User");
const sendSMS = require("../utils/sendSMS");
const sendEmail = require("../utils/sendEmail");
const { sendTelegramMessage } = require("../utils/sendTelegram");

const createLocationLink = (latitude, longitude) => {
  return `https://www.google.com/maps?q=${latitude},${longitude}`;
};

const buildTelegramMessage = (user, latitude, longitude, locationLink) => {
  return `🚨 SAFEHER EMERGENCY ALERT\n\nAn SOS alert has been triggered.\n\n👤 User: ${user.name}\n\n📍 Location: ${locationLink}\n\nLatitude: ${latitude}\nLongitude: ${longitude}\n\nPlease contact the user immediately.`;
};

const sendAlert = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (
      latitude === undefined ||
      longitude === undefined ||
      Number.isNaN(Number(latitude)) ||
      Number.isNaN(Number(longitude))
    ) {
      return res.status(400).json({ message: "Valid latitude and longitude are required" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const locationLink = createLocationLink(latitude, longitude);
    const telegramMessage = buildTelegramMessage(user, latitude, longitude, locationLink);

    const telegramContacts = user.emergencyContacts.filter((contact) => contact.telegramChatId);
    let sent = 0;
    let failed = 0;
    let notConnected = user.emergencyContacts.length - telegramContacts.length;

    for (const contact of telegramContacts) {
      const result = await sendTelegramMessage(contact.telegramChatId, telegramMessage);
      if (result.success) {
        sent += 1;
      } else {
        failed += 1;
        console.error(`Telegram send failed for ${contact.name}:`, result.error);
      }
    }

    const alert = await Alert.create({
      user: req.user.id,
      latitude,
      longitude,
      status: "Sent",
      telegramSent: sent,
      telegramFailed: failed,
      telegramNotConnected: notConnected,
    });

    const message = `🚨 SAFEHER EMERGENCY ALERT\n\nAn SOS alert has been triggered.\n\nLocation:\n${locationLink}`;
    const smsResults = [];

    for (const contact of user.emergencyContacts) {
      if (contact.phone) {
        const result = await sendSMS({ to: contact.phone, body: message });
        smsResults.push({ contact: contact.phone, ...result });
      }
    }

    const emailResults = [];
    const emailSubject = "SAFEHER EMERGENCY ALERT";
    const emailText = `SAFEHER EMERGENCY ALERT\n\nUser: ${user.name}\nTime: ${new Date().toLocaleString()}\nLocation: ${locationLink}`;

    if (user.email) {
      const emailResult = await sendEmail({
        to: user.email,
        subject: emailSubject,
        text: emailText,
        html: `<p><strong>SAFEHER EMERGENCY ALERT</strong></p><p>User: ${user.name}</p><p>Time: ${new Date().toLocaleString()}</p><p>Location: <a href="${locationLink}">${locationLink}</a></p>`,
      });
      emailResults.push(emailResult);
    }

    res.json({
      message: "SOS Alert Sent Successfully",
      alert,
      emergencyContacts: user.emergencyContacts,
      locationLink,
      telegram: { sent, failed, notConnected },
      smsResults,
      emailResults,
    });
  } catch (error) {
    console.error("SOS alert error:", error.message || error);
    const alert = await Alert.create({
      user: req.user.id,
      latitude: req.body.latitude,
      longitude: req.body.longitude,
      status: "Sent",
      telegramSent: 0,
      telegramFailed: 0,
      telegramNotConnected: 0,
    });

    res.status(500).json({
      message: "SOS alert stored, but an error occurred while processing notifications",
      error: error.message,
      alert,
      telegram: { sent: 0, failed: 0, notConnected: 0 },
    });
  }
};

const getAlertHistory = async (req, res) => {
  try {
    const alerts = await Alert.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  sendAlert,
  getAlertHistory,
};