const User = require("../models/user.model");

// Create user after Firebase login
exports.createUser = async (req, res) => {
  try {
    const { firebaseUid, role, name, phone } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ firebaseUid });
    if (existingUser) {
      return res.status(200).json(existingUser);
    }

    const user = await User.create({
      firebaseUid,
      role,
      name,
      phone,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};