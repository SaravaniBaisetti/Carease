const express = require("express");
const router = express.Router();

const { createUser } = require("../controllers/auth.controller");

// Create user
const authMiddleware = require("../middleware/auth.middleware");

router.post("/users", authMiddleware, createUser);


module.exports = router;