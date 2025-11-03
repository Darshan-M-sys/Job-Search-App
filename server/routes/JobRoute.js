const express = require("express");
const JobRoute = express.Router();
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
const Job = require("../models/Job");
const Employer = require("../models/employer");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME || "df9ml9wbz",
  api_key: process.env.API_KEY || "752489793971547",
  api_secret: process.env.API_SECRET || "5SA8xjLfSKjR9v5SlEjgMSlpVIE"
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  allowed_formats: ["jpg", "png", "jpeg", "gif", "webp", "icon"],
  folder: "profile"
});

const upload = multer({ storage: storage });
JobRoute.post("/post", upload.single("file"), async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ msg: "Login required" });

    const employer = await Employer.findOne({ userId });
    if (!employer) return res.status(404).json({ msg: "Employer not found" });

    const image_url = req.file?.path || null;
    const {
      job_title,
      job_description,
      job_experts,
      job_vacancy,
      company_name,
      skills_required,
      work_location,
      max_salary,
      min_salary,
      work_time
    } = req.body;

    const newJob = new Job({
      image_url,
      job_description,
      job_experts,
      job_title,
      job_vacancy,
      company_name,
      skills_required,
      work_location,
      min_salary,
      max_salary,
      work_time,
      employerId: employer._id
    });

    await newJob.save();

    await Employer.findByIdAndUpdate(
      employer._id,
      { $push: { jobs: newJob._id } },
      { new: true }
    );

    res.status(201).json({ msg: "Job posted successfully", data: newJob });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});
JobRoute.get("/get", async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ msg: "Login required" });

    const employer = await Employer.findOne({ userId });
    if (!employer) return res.status(404).json({ msg: "Employer not found" });

    const jobs = await Job.find({ employerId: employer._id });

    res.status(200).json({
      msg: jobs.length === 0 ? "No jobs posted yet" : "All jobs posted",
      data: jobs
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

JobRoute.get("/get/:jobId",async(req,res)=>{
  try {
    const jobId=req.params.jobId;
   let result= await Job.findOne({_id:jobId});
   res.json({data:result})
  } catch (error) {
    res.json({msg:"Internal Server Error"});
  }
})

module.exports = JobRoute;
