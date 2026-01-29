const express = require("express");
const router = express.Router();

const { createUser } = require("../controllers/auth.controller");

// Create user
router.post("/users", createUser);

module.exports = router;