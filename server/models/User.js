const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    emergencyContacts: [
      {
        name: String,
        phone: String,
        telegramChatId: {
          type: String,
          default: null,
        },
        telegramLinkToken: {
          type: String,
          default: null,
        },
        telegramLinkExpires: {
          type: Date,
          default: null,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);