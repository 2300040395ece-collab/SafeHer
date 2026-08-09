const twilio = require("twilio");

const sendSMS = async ({ to, body }) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE;

  if (!accountSid || !authToken || !from) {
    return {
      success: false,
      message: "SMS provider is not configured",
    };
  }

  try {
    const client = twilio(accountSid, authToken);

    await client.messages.create({
      body,
      from,
      to,
    });

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.message || "SMS sending failed",
    };
  }
};

module.exports = sendSMS;
