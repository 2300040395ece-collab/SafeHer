const axios = require("axios");

const getBotToken = () => process.env.TELEGRAM_BOT_TOKEN;

async function sendTelegramMessage(chatId, message) {
  const token = getBotToken();

  if (!token) {
    return {
      success: false,
      error: "Telegram bot token is not configured",
    };
  }

  if (!chatId) {
    return {
      success: false,
      error: "Invalid Telegram chat ID",
    };
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    const response = await axios.post(url, {
      chat_id: chatId,
      text: message,
      parse_mode: "Markdown",
    });

    if (response.data?.ok) {
      return { success: true };
    }

    return {
      success: false,
      error: response.data?.description || "Telegram API error",
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.description || error.message || "Telegram API request failed",
    };
  }
};

const getTelegramBotUsername = async () => {
  const token = getBotToken();
  if (!token) {
    return null;
  }

  if (process.env.TELEGRAM_BOT_USERNAME) {
    return process.env.TELEGRAM_BOT_USERNAME;
  }

  try {
    const response = await axios.get(`https://api.telegram.org/bot${token}/getMe`);
    if (response.data?.ok && response.data.result?.username) {
      return response.data.result.username;
    }
  } catch (error) {
    console.error("Failed to fetch Telegram bot username:", error.message || error);
  }

  return null;
};

module.exports = {
  sendTelegramMessage,
  getTelegramBotUsername,
};
