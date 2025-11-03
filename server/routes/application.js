const express = require("express");
const Application = require("../models/application");
const Job = require("../models/Job");
const Seeker = require("../models/Profile");

const appRoute = express.Router();

appRoute.post("/apply/:jobId", async (req, res) => {
  try {
    const seekerId = req.session.userId;
    if (!seekerId) return res.json({ msg: "Login required" });

    const profileID=await Seeker.findOne({userId:seekerId});
    if(!profileID)return res.json({msg:"Profile Not found create Profile"})
    const jobId = req.params.jobId;
    const job = await Job.findById(jobId);
    if (!job) return res.json({ msg: "Job not found" });

    const existingApp = await Application.findOne({ seekerId, jobId });
    if (existingApp)
      return res.json({ msg: "You already applied for this job" });

   
    const newApp = new Application({
      seekerId,
      jobId: job._id,
      employerId: job.employerId,
      status: "Pending"
    });
    await newApp.save();


    await Seeker.findOneAndUpdate(
      { userId: seekerId },
      { $push: { applications: newApp._id } },
      { new: true, upsert: true }
    );

  
    const populatedApp = await Application.findById(newApp._id)
      .populate("jobId")
      .populate("employerId");

    res.json({ msg: "Application submitted", data: populatedApp });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = appRoute;
