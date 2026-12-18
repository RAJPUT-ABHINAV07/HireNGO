
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.warn("MONGO_URI is not set. The API will start without database-backed routes.");
      return false;
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully!");
    return true;
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    console.warn("The API will continue running; database-backed routes will be unavailable.");
    return false;
  }
};

module.exports = connectDB;
