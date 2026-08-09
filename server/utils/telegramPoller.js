const axios = require("axios");
const User = require("../models/User");

let pollingStarted = false;
let pollingInProgress = false;
let updateOffset = 0;
let retryTimer = null;
let shutdownRequested = false;

const deleteTelegramWebhook = async (token) => {
  try {
    const response = await axios.post(`https://api.telegram.org/bot${token}/deleteWebhook`);
    if (response.data?.ok) {
      console.log("✅ Telegram webhook deleted; getUpdates polling is enabled.");
      return true;
    }

    console.warn("Telegram deleteWebhook returned:", response.data?.description || response.data);
  } catch (error) {
    console.warn(
      "Telegram deleteWebhook failed:",
      error.response?.data?.description || error.message || error
    );
  }

  return false;
};

async function startTelegramPolling() {
  if (pollingStarted) {
    console.log("Telegram polling already started; ignoring duplicate start.");
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn("Telegram bot token not configured; polling disabled.");
    return;
  }

  pollingStarted = true;
  shutdownRequested = false;
  console.log("🤖 Telegram polling started");

  await deleteTelegramWebhook(token);

  const poll = async () => {
    if (shutdownRequested || pollingInProgress) {
      return;
    }

    pollingInProgress = true;
    const url = `https://api.telegram.org/bot${token}/getUpdates`;

    try {
      const response = await axios.get(url, {
        params: {
          offset: updateOffset + 1,
          timeout: 30,
        },
      });

      if (response.data?.ok && Array.isArray(response.data.result)) {
        for (const update of response.data.result) {
          if (update.update_id != null) {
            updateOffset = Math.max(updateOffset, update.update_id);
          }

          if (update.message && update.message.text && update.message.text.startsWith("/start")) {
            await handleStartCommand(update.message);
          }
        }
      }
    } catch (error) {
      const errorMessage = error.response?.data?.description || error.message || error;
      if (error.response?.status === 409) {
        console.error("Telegram polling conflict:", errorMessage);
      } else {
        console.error("Telegram polling error:", errorMessage);
      }
    } finally {
      pollingInProgress = false;
      if (!shutdownRequested) {
        retryTimer = setTimeout(poll, 1000);
      }
    }
  };

  poll();
};

const stopTelegramPolling = () => {
  shutdownRequested = true;
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
};


const handleStartCommand = async (message) => {
  try {
    const args = message.text.split(" ").slice(1);
    const linkingToken = args[0];

    if (!linkingToken) {
      return;
    }

    const user = await User.findOne({
      "emergencyContacts.telegramLinkToken": linkingToken,
    });

    if (!user) {
      return;
    }

    const contact = user.emergencyContacts.find(
      (contact) => contact.telegramLinkToken === linkingToken
    );

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      return;
    }

    if (!contact || !contact.telegramLinkExpires || contact.telegramLinkExpires < new Date()) {
      await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        chat_id: message.chat.id,
        text: "⚠️ This Telegram connection link is invalid or has expired. Please request a new connection link from the SafeHer app.",
      });
      return;
    }

    contact.telegramChatId = message.chat.id.toString();
    contact.telegramLinkToken = null;
    contact.telegramLinkExpires = null;

    await user.save();

    await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      chat_id: message.chat.id,
      text: "✅ SafeHer Telegram Connected\n\nYou are now connected as an emergency contact.\n\nYou will receive emergency SOS alerts from SafeHer.",
    });
  } catch (error) {
    console.error("Telegram /start handling failed:", error.response?.data || error.message || error);
  }
};

module.exports = { startTelegramPolling, stopTelegramPolling };
