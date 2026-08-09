const path = require("path");
const envPath = path.resolve(__dirname, ".env");
require("dotenv").config({ path: envPath });

const app = require("./app");
const { connectDB, getDbStatus } = require("./config/db");
const { startTelegramPolling, stopTelegramPolling } = require("./utils/telegramPoller");

const PORT = process.env.PORT || 5000;
let server;

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    database: getDbStatus(),
  });
});

const startServer = async () => {
  const dbConnected = await connectDB();

  if (!dbConnected) {
    console.error("❌ Application startup aborted because MongoDB is unavailable");
    process.exit(1);
  }

  startTelegramPolling();

  server = app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

const shutdown = () => {
  stopTelegramPolling();
  if (server) {
    server.close(() => process.exit(0));
  } else {
    process.exit(0);
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

startServer();