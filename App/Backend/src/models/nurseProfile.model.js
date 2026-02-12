const mongoose = require("mongoose");

const nurseProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    licenseId: String,
    verified: {
      type: Boolean,
      default: false,
    },
    assignedElders: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ElderProfile",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("NurseProfile", nurseProfileSchema);
