const express=require("express")
const seekerP=express.Router();
const Seeker=require("../models/Profile")
const cloudinary=require("cloudinary").v2
const {CloudinaryStorage}=require("multer-storage-cloudinary");
const multer=require("multer");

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
seekerP.post("/seekerProfile",upload.single("file"),async(req,res)=>{
  try {
    const userId=req.session.userId;
    if(!userId)
    {
      return res.status(401).json({msg:"login require"})
    }
    const User= await Seeker.findOne({userId:userId});
    if(User){
      return res.status(200).json({msg:'Profile is already created'})
    }
    const Image_url=req.file?req.file.path:null;
  const  {firstname,lastname,bio,address,phone,education,jobrole,postalcode,companyinterested,skills,email}=req.body;
  const applications=[];
   const newProfile=new Seeker({
    userId:userId,firstname:firstname,bio:bio,jobrole:jobrole,companyinterested:companyinterested,phone:phone,postalcode:postalcode,address:address,lastname:lastname,image_url:Image_url,education:education,skills:skills,email:email ,applications:applications
   });
   await newProfile.save();
   res.status(201).json({msg:"Profile is created",data:newProfile});
  } catch (error) {
    res.status(500).json({msg:"Internal server Error"});
  }
})
seekerP.get("/seekerProfile",async(req,res)=>{
  try {
    const userId=req.session.userId;
   if(!userId){
   return res.status(401).json({msg:"login is required"})
   }
    const seekerProfile=await Seeker.findOne({userId:userId})
    if(!seekerProfile){
      return res.status(404).json({msg:"Profile not found"})
    }
    res.status(200).json({data:seekerProfile});
  } catch (error) {
    res.status(500).json({msg:"Internal server Error"})
  }
})

seekerP.put("/seekerProfile/update", upload.single("file"), async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ msg: "Login required" });
    }

    // Check if user already has a profile
    const existingUser = await Seeker.findOne({ userId: userId });
    if (!existingUser) {
      return res.status(404).json({ msg: "Profile not found" });
    }

    // File upload
    const Image_url = req.file ? req.file.path : existingUser.image_url;

    // Extract fields from body
    const {
      firstname,
      lastname,
      bio,
      address,
      phone,
      education,
      jobrole,
      postalcode,
      companyinterested,
      skills,
      email,
      applications,
    } = req.body;

    // Update the fields
    existingUser.firstname = firstname || existingUser.firstname;
    existingUser.lastname = lastname || existingUser.lastname;
    existingUser.bio = bio || existingUser.bio;
    existingUser.address = address || existingUser.address;
    existingUser.phone = phone || existingUser.phone;
    existingUser.education = education || existingUser.education;
    existingUser.jobrole = jobrole || existingUser.jobrole;
    existingUser.postalcode = postalcode || existingUser.postalcode;
    existingUser.companyinterested = companyinterested || existingUser.companyinterested;
    existingUser.skills = skills || existingUser.skills;
    existingUser.email = email || existingUser.email;
    existingUser.image_url = Image_url;
    existingUser.applications=applications||existingUser.applications
    await existingUser.save();
    res.status(200).json({ msg: "Profile updated successfully", data: existingUser });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

module.exports=seekerP;