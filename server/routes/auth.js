const express=require("express");
const authRoute=express.Router();
const user =require("../models/user")
const bcrypt=require("bcryptjs");
authRoute.post("/register",async(req,res)=>{
  try {
    const {username,email,password}=req.body;
    const User= await user.findOne({email:email});
    if(User){
      return res.status(200).json({msg:"User already exist"});
    }
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 const isValid=regex.test(email);
 if(!isValid){
  return res.json({msg:"Invalid email pattern use example@gmail.com "})
 }
 if(password.length<8){
  return res.json({msg:"use strong password"})
 }
 if(email==="" || password==="" || username===""){
  return res.json({msg:"fill all fields"})
 }
    const salt=await bcrypt.genSalt(10);
    const hashPass=await bcrypt.hash(password,salt);
    const newUser=new user({username,email,password:hashPass});
    await newUser.save();
    res.status(201).json({msg:"User registered successfully"});
  } catch (error) {
    res.status(500).json({msg:"Internal server error"})
  }
})

authRoute.post("/login",async(req,res)=>{
  try {
    const {email,password}=req.body;
   const  User=await user.findOne({email:email});
   if(!User){
    return res.json({msg:"user does not exist"});
   }
   const isMatch=await bcrypt.compare(password,User.password);
    if(!isMatch){
      return res.json({msg:"Invalid Credential"})
    }
    req.session.userId=User._id;
    req.session.username=User.username;
    req.session.email=User.email;
    res.status(200).json({msg:'User Login successfully'});
  } catch (error) {
res.status(500).json({msg:"Internal server Error"})
  }
})
authRoute.get("/login",(req,res)=>{
  try {
    const userId=req.session.userId;
    const username=req.session.username;
    const email=req.session.email;
    if(!userId){
      return res.status(401).json({msg:"login is required"})
    }
    res.status(200).json({username:username,email:email,userId:userId})
  } catch (error) {
    res.status(500).json({msg:"Internal server error"})
  }
})
authRoute.post("/logout",(req,res)=>{
  try {
 req.session.destroy(err=>{
  if(err){
    res.status(500).json({msg:"logout fail"})
  }
  res.clearCookie("connect.sid")
  res.status(200).json({msg:'user logout successfully'})
 });
  } catch (error) {
    res.status(500).json({msg:"Internal server error"})
  }
})


module.exports=authRoute;