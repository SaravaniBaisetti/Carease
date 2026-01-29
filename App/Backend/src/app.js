const express = require("express");
const cors = require("cors");

const app = express();



app.use((req, res, next) => {
  console.log("🔥 Incoming request:", req.method, req.url);
  next();
});




// Middleware
app.use(cors()); // allows frontend to talk to backend
app.use(express.json()); // parse JSON request bodies

// Basic health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running ✅" });
});


app.use("/api/users", require("./routes/user.routes"));



module.exports = app;