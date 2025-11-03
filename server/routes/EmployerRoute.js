const express=require("express");
const employerRoute=express.Router()

const cloudinary=require("cloudinary").v2
const {CloudinaryStorage}=require("multer-storage-cloudinary");
const multer=require("multer");
const Employer = require("../models/employer");

cloudinary.config({
  cloud_name:process.env.CLOUD_NAME||"df9ml9wbz",
  api_key:process.env.API_KEY||"752489793971547",
  api_secret:process.env.API_SECRET||"5SA8xjLfSKjR9v5SlEjgMSlpVIE"
})
const storage= new CloudinaryStorage({
  cloudinary:cloudinary,
  allowed_formats:['jpg',"png","jpeg","gif","webp","icon"],
  folder:"profile"
});
const upload=multer({storage:storage});
employerRoute.post("/employer",upload.single("file"),async(req,res)=>{
  try {
    const userId=req.session.userId;
    if(!userId)
    {
      return res.status(401).json({msg:"login require"})
    }
    const User= await Employer.findOne({userId:userId});
    if(User){
      return res.status(200).json({msg:'Profile is already created'})
    }
    const Image_url=req.file?req.file.path:null;
    const jobs=[];
  const  {company_name,company_mission,bio,address,level,company_type,awards,work_location,branch,past_workers}=req.body;

   const newProfile=new Employer({
    userId:userId,company_name:company_name,company_mission:company_mission,company_type:company_type,work_location:work_location,branch:branch,jobs:jobs,image_url:Image_url,bio:bio,address:address,awards,level:level,past_workers:past_workers
   });
   await newProfile.save();
   res.status(201).json({msg:"Profile is created",data:newProfile});
  } catch (error) {
    res.status(500).json({msg:"Internal server Error"});
  }
})

employerRoute.get("/employer",async(req,res)=>{
  try {
    const userId=req.session.userId;
   if(!userId){
   return res.status(401).json({msg:"login is required"})
   }
    const EmployerProfile=await Employer.findOne({userId:userId})
    if(!EmployerProfile){
      return res.status(404).json({msg:"Profile not found"})
    }
    res.status(200).json({data:EmployerProfile});
  } catch (error) {
    res.status(500).json({msg:"Internal server Error"})
  }
})

employerRoute.put("/employer/update", upload.single("file"), async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ msg: "Login required" });
    }
    const existingUser = await Employer.findOne({ userId: userId });
    if (!existingUser) {
      return res.status(404).json({ msg: "Profile not found" });
    }
    const Image_url = req.file ? req.file.path : existingUser.image_url;

    const {
   company_name,company_mission,bio,address,level,company_type,awards,work_location,branch,jobs,past_workers
    } = req.body;
    existingUser.company_name = company_name || existingUser.company_name;
    existingUser.company_mission = company_mission || existingUser.company_mission;
    existingUser.bio = bio || existingUser.bio;
    existingUser.address = address || existingUser.address;
    existingUser.company_type = company_type || existingUser.company_type;
  
    existingUser.level = level || existingUser.level;
    existingUser.past_workers = past_workers || existingUser.past_workers;
    existingUser.awards = awards || existingUser.awards;
    existingUser.work_location = work_location || existingUser.work_location;
    existingUser.branch = branch || existingUser.branch;
    existingUser.jobs = jobs || existingUser.jobs;
    existingUser.image_url = Image_url;
    
    await existingUser.save();
    res.status(200).json({ msg: "Profile updated successfully", data: existingUser });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

employerRoute.get("/employer/:employerId",async(req,res)=>{
  try {
    const employerId=req.params.employerId;
    const employer=await Employer.findOne({_id:employerId})
    res.json({data:employer})
  } catch (error) {
    res.json({msg:"Internal server Error"})
  }
})

module.exports=employerRoute;