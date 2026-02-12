const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      enum: ["elder", "family", "caregiver", "nurse", "admin"],
      required: true,
    },
    name: String,
    phone: String,
    email: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
