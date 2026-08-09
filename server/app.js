const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");
const alertRoutes = require("./routes/alertRoutes");
const { getDbStatus } = require("./config/db");

const app = express();

// ✅ CORS MUST COME FIRST
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true,
}));

app.use(express.json());

app.use((req, res, next) => {
  if (req.path === "/health") {
    return next();
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database unavailable",
      database: getDbStatus(),
    });
  }

  return next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/alert", alertRoutes);

module.exports = app;