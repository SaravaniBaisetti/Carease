const mongoose = require("mongoose");

const familyLinkSchema = new mongoose.Schema(
  {
    elderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ElderProfile",
      required: true,
    },
    familyUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    relationship: {
      type: String,
      enum: ["son", "daughter", "spouse", "relative"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FamilyLink", familyLinkSchema);
