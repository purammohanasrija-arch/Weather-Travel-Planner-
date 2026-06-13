const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema({
  city: { type: String, required: true },
  country: { type: String, default: "" },
  days: { type: Number, default: 1 },
  budget: { type: Number, default: 0 },
  notes: { type: String, default: "" },
  weather: { type: String, default: "" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Trip", TripSchema);
