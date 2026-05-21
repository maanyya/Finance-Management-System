// This is the main entry point of our backend
// It starts the Express server and connects to the database
// Also initializes Firebase for cloud backup

const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import Firebase config to initialize it
require("./config/firebase");

const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const reportRoutes = require("./routes/reportRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const filterRoutes = require("./routes/filterRoutes");
const aiRoutes = require("./routes/aiRoutes");
const chatbotRoutes = require("./routes/chatbotRoutes");
const reportsAnalyticsRoutes = require("./routes/reportsAnalyticsRoutes");
const { errorHandler } = require("./middleware/errorHandler");

// We need to import models so Sequelize knows about them
// and creates the tables when we sync
require("./models/Transaction");
require("./models/Budget");

const app = express();

// Middleware
app.use(cors()); // allows frontend to talk to backend
app.use(express.json()); // allows us to read JSON from request body

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/filters", filterRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/analytics", reportsAnalyticsRoutes);

// Simple test route
app.get("/", (req, res) => {
  res.send("Finance Management System API is running");
});

// Error handling middleware (MUST be at the end after all other routes)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to DB and start server
// sequelize.sync() creates the tables if they don't exist
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database connected and tables synced");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database connection failed:", error.message);
  });
