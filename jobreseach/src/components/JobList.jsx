import React, { useEffect, useState } from "react";
import axios from "axios";
import "./jobcards.css";
import Footer from "./Footer";

const JobList = ({data}) => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/joblist/get?role=stack&location=b`);
        setJobs(res.data.data);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="job-container">
      <h1 className="job-heading">Available Job Listings</h1>

      <div className="job-grid">
        {jobs.map((job) => (
          <div key={job._id} className="job-card">
            <img
              src={job.image_url || "/default-company.png"}
              alt={job.company_name}
              className="job-image"
            />
            <div className="job-content">
              <h2 className="job-title">{job.job_title}</h2>
              <p className="job-company">{job.company_name}</p>
              <p className="job-desc">{job.job_description.slice(0, 90)}...</p>
              <div className="job-details">
                <span>💼 {job.work_time}</span>
                <span>📍 {job.work_location}</span>
              </div>
              <div className="job-salary">
                💰 {job.min_salary} - {job.max_salary}
              </div>
              <div className="job-list-btn">
              <button className="apply-btn">Apply Now</button>
              <button className="apply-btn">Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
};

export default JobList;
