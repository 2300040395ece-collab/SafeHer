const dns = require("dns");
const mongoose = require("mongoose");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

let connectionError = null;
let connectionAttempted = false;

const getDbStatus = () => ({
  connected: mongoose.connection.readyState === 1,
  readyState: mongoose.connection.readyState,
  error: connectionError,
});

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    connectionError = "MONGO_URI is not defined in .env";
    console.error("❌ MongoDB connection failed: MONGO_URI is not defined in .env");
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    connectionError = null;
    return true;
  }

  if (connectionAttempted && connectionError) {
    return false;
  }

  try {
    connectionAttempted = true;

    await mongoose.connect(uri, {
      dbName: "safeher",
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
      socketTimeoutMS: 20000,
    });

    connectionError = null;
    console.log("✅ MongoDB Connected Successfully");
    return true;
  } catch (error) {
    connectionError = error.message;
    console.error("❌ MongoDB connection failed:", error.message);
    return false;
  }
};

mongoose.connection.on("connected", () => {
  connectionError = null;
});

mongoose.connection.on("error", (error) => {
  connectionError = error.message;
});

mongoose.connection.on("disconnected", () => {
  connectionError = "MongoDB disconnected";
});

module.exports = { connectDB, getDbStatus };