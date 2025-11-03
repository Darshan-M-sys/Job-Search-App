const express = require("express");
const Application = require("../models/application");
const Seeker = require("../models/Profile");
const Employer = require("../models/employer");
const Job = require("../models/Job");

const employerApp = express.Router();

employerApp.get("/applicants", async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ msg: "Login required" });

    const employer = await Employer.findOne({ userId });
    if (!employer) return res.status(403).json({ msg: "You are not an employer" });

    // Get all applications for this employer
    const applications = await Application.find({ employerId: employer._id });
    if (applications.length === 0)
      return res.status(404).json({ msg: "No applicants found" });

    // Get seeker details
    const seekerIds = applications.map(app => app.seekerId);
    const seekers = await Seeker.find({ userId: { $in: seekerIds } });

    // Get job details
    const jobIds = applications.map(app => app.jobId);
    const jobs = await Job.find({ _id: { $in: jobIds } });

    // Merge data for response
    const result = applications.map(app => {
      const seeker = seekers.find(s => s.userId.toString() === app.seekerId.toString());
      const job = jobs.find(j => j._id.toString() === app.jobId.toString());
      return {
        application: app,
        seeker: seeker || null,
        job: job || null,
      };
    });

    res.status(200).json({ data: result });
  } catch (error) {
    console.error("❌ Error fetching applicants:", error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

module.exports = employerApp;
