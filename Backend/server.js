const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();
const taskRoutes = require("./routes/taskRoutes");

const allowedOrigins = new Set(
  (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
);

// Middleware
app.use(
  cors({
    origin(origin, callback) {
      callback(null, !origin || allowedOrigins.has(origin));
    },
  })
);

app.use(express.json({ limit: "10kb" }));
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("TaskFlow Backend is Running!");
});

// Start server
async function startServer() {
  if (!process.env.MONGO_URI || !process.env.MONGO_URI.trim()) {
    console.error("MONGO_URI is missing. Please check your .env file.");
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");

    const port = process.env.PORT || 5000;

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exitCode = 1;
  }
}

startServer();
