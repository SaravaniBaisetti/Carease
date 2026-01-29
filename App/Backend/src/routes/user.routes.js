const router = require("express").Router();
const { createUser } = require("../controllers/auth.controller");

// POST /api/users
router.post("/", createUser);

module.exports = router;