const express=require('express');
const partnerApiRoute=express.Router()
const axios=require("axios")
partnerApiRoute.get("/api/data", async (req, res) => {
  try {
    const response = await axios.get("https://jobicy.com/api/v2/remote-jobs");
    const jobs = response.data.jobs || [];
    res.json({ jobs });
  } catch (error) {
    console.error("Error fetching jobs:", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
});


module.exports=partnerApiRoute;