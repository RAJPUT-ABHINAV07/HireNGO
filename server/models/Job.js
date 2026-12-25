
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    organization: {
      type: String,
      required: true,
    },

    cause: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    jobType: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      default: "On-site",
    },

    salary: {
      type: String,
      default: "Not disclosed",
    },

    description: {
      type: String,
      required: true,
    },

    responsibilities: {
      type: [String],
      default: [],
    },

    requirements: {
      type: [String],
      default: [],
    },

    organizationInfo: {
      type: String,
      default: "",
    },

    applicationUrl: {
      type: String,
      default: "",
      trim: true,
    },

    deadline: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
