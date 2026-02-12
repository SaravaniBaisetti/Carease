const mongoose = require("mongoose");

const elderProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    age: Number,
    medicalNotes: String,
    emergencyContacts: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ElderProfile", elderProfileSchema);
