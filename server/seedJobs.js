
require("dotenv").config();

const mongoose = require("mongoose");
const Job = require("./models/Job");

const jobs = [
  {
    title: "Education Coordinator",
    organization: "Smile Foundation",
    cause: "Education",
    city: "Ahmedabad",
    jobType: "Full-time",
    location: "On-site",
    salary: "₹20,000 - ₹30,000/month",
    description:
      "Coordinate educational programs and support children in local communities.",
    responsibilities: [
      "Manage educational activities.",
      "Coordinate with teachers and volunteers.",
      "Track student progress.",
    ],
    requirements: [
      "Graduate in any discipline.",
      "Good communication skills.",
      "Interest in social work.",
    ],
    organizationInfo:
      "Smile Foundation works towards education, healthcare and community development.",
  },
  {
    title: "Social Media Executive",
    organization: "CRY Foundation",
    cause: "Child Welfare",
    city: "Mumbai",
    jobType: "Full-time",
    location: "Hybrid",
    salary: "₹18,000 - ₹25,000/month",
    description:
      "Manage social media campaigns to spread awareness about child rights.",
    responsibilities: [
      "Create social media content.",
      "Manage online campaigns.",
      "Track engagement and performance.",
    ],
    requirements: [
      "Basic digital marketing knowledge.",
      "Good writing skills.",
    ],
    organizationInfo:
      "CRY works to ensure children's rights and opportunities.",
  },
  {
    title: "Field Volunteer",
    organization: "Teach For India",
    cause: "Education",
    city: "Pune",
    jobType: "Part-time",
    location: "On-site",
    salary: "Volunteer opportunity",
    description:
      "Support educational activities and community learning programs.",
    responsibilities: [
      "Help students with learning activities.",
      "Support classroom activities.",
    ],
    requirements: [
      "Interest in teaching.",
      "Willingness to work with children.",
    ],
    organizationInfo:
      "Teach For India works towards educational equity.",
  },
  {
    title: "Fundraising Executive",
    organization: "Akshaya Patra",
    cause: "Hunger Relief",
    city: "Ahmedabad",
    jobType: "Full-time",
    location: "On-site",
    salary: "₹22,000 - ₹35,000/month",
    description:
      "Help raise funds for food distribution and community programs.",
    responsibilities: [
      "Build donor relationships.",
      "Coordinate fundraising campaigns.",
      "Prepare fundraising reports.",
    ],
    requirements: [
      "Communication skills.",
      "Interest in fundraising.",
    ],
    organizationInfo:
      "Akshaya Patra supports meal programs for children.",
  },
  {
    title: "Healthcare Program Assistant",
    organization: "Community Health NGO",
    cause: "Healthcare",
    city: "Delhi",
    jobType: "Contract",
    location: "On-site",
    salary: "₹15,000 - ₹22,000/month",
    description:
      "Assist in organizing healthcare awareness and outreach programs.",
    responsibilities: [
      "Organize health awareness sessions.",
      "Coordinate with healthcare workers.",
    ],
    requirements: [
      "Graduate qualification.",
      "Organizational skills.",
    ],
    organizationInfo:
      "A community organization supporting healthcare awareness.",
  },
  {
    title: "Environment Project Assistant",
    organization: "Green Earth NGO",
    cause: "Environment",
    city: "Bengaluru",
    jobType: "Internship",
    location: "Hybrid",
    salary: "₹8,000/month",
    description:
      "Assist with environmental awareness and sustainability projects.",
    responsibilities: [
      "Support plantation drives.",
      "Prepare project reports.",
    ],
    requirements: [
      "Interest in environmental protection.",
      "Basic computer knowledge.",
    ],
    organizationInfo:
      "An organization working towards environmental sustainability.",
  },
];

async function seedJobs() {
  try {
    const mongoURI = process.env.MONGO_URI ||
      process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MongoDB URI not found in .env");
    }

    await mongoose.connect(mongoURI);

    await Job.deleteMany({});
    await Job.insertMany(jobs);

    console.log("Sample jobs added successfully!");

  } catch (error) {
    console.error("Seeding error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedJobs();
