const mongoose = require("mongoose");
const Newsletter = require("../models/Newsletter");

exports.subscribe = async (req, res) => {
  const email =
    typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: "Newsletter storage is unavailable. Please configure MongoDB and try again.",
      });
    }

    const result = await Newsletter.updateOne(
      { email },
      { $setOnInsert: { email } },
      { upsert: true, runValidators: true }
    );
    if (!result.upsertedCount) {
      return res.status(409).json({
        success: false,
        message: "This email is already subscribed.",
      });
    }
    res.status(201).json({
      success: true,
      message: "Thanks for subscribing to our updates!",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already subscribed.",
      });
    }
    console.error("Newsletter subscription failed:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to save your subscription. Please try again.",
    });
  }
};
