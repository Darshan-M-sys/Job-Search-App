const express=require("express");
const userRemoveApp=express.Router();
const Application = require("../models/application");
const Seeker = require("../models/Profile");

userRemoveApp.delete("/delete/:appId", async (req, res) => {
  try {
    const appId = req.params.appId;
      const seekerId=req.session.userId;
         if(!seekerId){
      return res.status(401).json({msg:"Login is required"})
    }
    const application = await Application.findOneAndDelete({ _id: appId,seekerId:seekerId });
    if (!application) {
      return res.status(404).json({ msg: "Application not found" });
    }
   await Seeker.findOneAndUpdate(
      { userId: seekerId },
      { $pull: { applications: appId } } 
    );
    res.status(200).json({ msg: "Application deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

module.exports=userRemoveApp;