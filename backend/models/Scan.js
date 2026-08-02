const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema({
  text: String,

  riskScore: Number,

  flags: [String],

  verdict: String,

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Scan", scanSchema);