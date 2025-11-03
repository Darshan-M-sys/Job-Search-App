const express = require("express");
const Job = require("../models/Job");
const joblist = express.Router();

joblist.get("/joblist/get", async (req, res) => {
  try {
    const { role, location } = req.query;
    const filter = {};

    if (role) filter.job_title = { $regex: role, $options: "i" };
    if (location) filter.work_location = { $regex: location, $options: "i" };

    const jobs = await Job.find(filter);
    res.status(200).json({ data: jobs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

module.exports = joblist;
