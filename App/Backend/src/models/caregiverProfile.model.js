const mongoose = require("mongoose");

const caregiverProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    experience: String,
    assignedElders: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ElderProfile",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("CaregiverProfile", caregiverProfileSchema);
