const express = require("express");
const transactionRoutes = require("./routes/transactionRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Banking API is running");
});

// Routes
app.use("/api", transactionRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;