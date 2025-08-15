const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  ChatUUID: {
    type: String,
  },
  From: {
    type: String,
  },
  Message: {
    type: String,
  },
  SentAt: {
    type: Date,
  },
});

module.exports = mongoose.model("messages", MessageSchema);
