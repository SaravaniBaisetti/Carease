require("dotenv").config(); // load .env variables
const app = require("./app"); // Express app
const connectDB = require("./config/db"); // MongoDB connection

// Connect to MongoDB
connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});