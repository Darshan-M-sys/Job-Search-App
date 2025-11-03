const express = require("express");
const seekerAppView = express.Router();
const Seeker = require("../models/Profile");

seekerAppView.get("/applications", async (req, res) => {
  try {
    const seekerId = req.session.userId;
    if (!seekerId) return res.status(401).json({ msg: "Login required" });

    const seekerProfile = await Seeker.findOne({ userId: seekerId })
      .populate({
        path: "applications",
        populate: [
          { path: "jobId", model: "Job" },
          { path: "employerId", model: "Employer" }
        ]
      });

    if (!seekerProfile) return res.status(404).json({ msg: "Seeker profile not found" });
    res.status(200).json({ msg: "Applications fetched successfully", applications: seekerProfile.applications });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
});


seekerAppView.get("/seeker/:seekerId",async(req,res)=>{
  try {
const seekerId=req.params.seekerId;
const seeker=await Seeker.findOne({_id:seekerId})
     res.json({data:seeker})
  } catch (error) {
     res.json({msg:"Internal Server Error"})
  }
})



module.exports = seekerAppView;
