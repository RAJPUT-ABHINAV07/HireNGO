
const Job = require("../models/Job");

// GET all jobs with filters and pagination
exports.getJobs = async (req, res) => {
  try {
    const {
      cause,
      city,
      jobType,
      search,
      page = 1,
      limit = 6,
    } = req.query;

    const filter = {};

    if (cause) {
      filter.cause = { $regex: cause, $options: "i" };
    }

    if (city) {
      filter.city = { $regex: city, $options: "i" };
    }

    if (jobType) {
      filter.jobType = { $regex: jobType, $options: "i" };
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { organization: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(
      50,
      Math.max(1, Number(limit) || 6)
    );

    const totalJobs = await Job.countDocuments(filter);

    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageLimit)
      .limit(pageLimit);

    res.status(200).json({
      success: true,
      jobs,
      currentPage,
      totalPages: Math.ceil(totalJobs / pageLimit),
      totalJobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET single job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid job ID",
    });
  }
};
