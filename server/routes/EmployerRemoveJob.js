const express = require("express");
const Job = require("../models/Job");
const Employer = require("../models/employer");
const employerRemoveJob = express.Router();

employerRemoveJob.delete("/job/delete/:jobId", async (req, res) => {
  try {
    const userId = req.session.userId;
    const jobId = req.params.jobId;


    if (!userId) {
      return res.status(401).json({ msg: "Login is required" });
    }

    const employer = await Employer.findOne({ userId });
    if (!employer) {
      return res.status(403).json({ msg: "You are not an employer" });
    }

    const job = await Job.findOne({ _id: jobId, employerId: employer._id });
    if (!job) {
      return res.status(404).json({ msg: "Job not found or not owned by you" });
    }
    await Job.findByIdAndDelete(jobId);
    await Employer.findByIdAndUpdate(
      employer._id,
      { $pull: { jobs: jobId } },
      { new: true }
    );

    res.status(200).json({ msg: "Job removed successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

module.exports = employerRemoveJob;
