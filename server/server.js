
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const newsletterRoutes = require("./routes/newsletterRoutes");
const jobRoutes = require("./routes/jobRoutes");

dotenv.config();

const connectDB = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/newsletter", newsletterRoutes);
app.use("/api/jobs", jobRoutes);

app.get("/", (req, res) => {
  res.json({ success: true, message: "HireNGO API is running." });
});

app.get("/api/health", (req, res) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1;
  res.status(isDatabaseConnected ? 200 : 503).json({
    success: isDatabaseConnected,
    database: isDatabaseConnected ? "connected" : "disconnected",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Unable to start the API:", error.message);
  process.exitCode = 1;
});
