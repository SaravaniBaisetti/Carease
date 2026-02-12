const express = require("express");
const cors = require("cors");

const app = express();

// 🔥 Logger (fine)
app.use((req, res, next) => {
  console.log("🔥 Incoming request:", req.method, req.url);
  next();
});

// ✅ Middleware — ORDER MATTERS
app.use(cors());
app.use(express.json()); // 👈 THIS must come BEFORE routes
app.use(express.urlencoded({ extended: true })); // 👈 ADD THIS

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running ✅" });
});

// ✅ Routes
app.use("/api", require("./routes/auth.routes"));

module.exports = app;
