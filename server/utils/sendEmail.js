const nodemailer = require("nodemailer");

const sendEmail = async ({ to, subject, text, html }) => {
  const host = process.env.EMAIL_HOST;
  const port = process.env.EMAIL_PORT;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!host || !port || !user || !pass) {
    return {
      success: false,
      message: "Email provider is not configured",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(port),
      secure: Number(port) === 465,
      auth: {
        user,
        pass,
      },
    });

    await transporter.sendMail({
      from: `SafeHer <${user}>`,
      to,
      subject,
      text,
      html,
    });

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Email sending failed",
    };
  }
};

module.exports = sendEmail;
