import React, { useEffect, useState } from "react";
import "./searchbar.css";
import { IoBag } from "react-icons/io5";
import { ImLocation } from "react-icons/im";
import axios from "axios";
import "./jobcards.css";
import Footer from "./Footer";
import { Link } from "react-router-dom";
const SearchBar = () => {
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState({}); 
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (r = "", l = "") => {
    try {
      const res = await axios.get(
        `http://localhost:5000/joblist/get?role=${r}&location=${l}`
      );
      setJobs(res.data.data || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  const handleSearch = () => {
    fetchJobs(role, location);
  };

  const handleApply = async (jobid) => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/apply/${jobid}`,
        {},
        { withCredentials: true }
      );
      alert(res.data.msg);

  if(res.data.msg==="Application submitted"){
      setAppliedJobs((prev) => ({
        ...prev,
        [jobid]: true,
      }));
    }
    } catch (err) {
      console.error(err);
      alert("Failed to apply. Please try again.");
    }
  };

  return (
    <>
    <div>
      <h1 className="home-heading">
        Find your next career opportunity with <span>JobScope</span>
      </h1>

  
      <div className="search-bar-container">
        <div className="search-bg">
          <div className="search-bar1-container">
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Job title, industry, company?"
            />
            <p>
              <IoBag className="search-bar-icons" />
            </p>
          </div>

          <div className="search-bar1-container">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, state, country?"
            />
            <p>
              <ImLocation className="search-bar-icons" />
            </p>
          </div>
        </div>

        <div className="searchbar-btn">
          <button onClick={handleSearch}>Search Job</button>
        </div>
      </div>

 
      <div className="job-container">
        <h1 className="job-heading">Available Job Listings</h1>

        <div className="job-grid">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <div key={job._id} className="job-card">
                <img
                  src={job.image_url || "/default-company.png"}
                  alt={job.company_name}
                  className="job-image"
                />
                <div className="job-content">
                  <h2 className="job-title">{job.job_title}</h2>
                  <p className="job-company">{job.company_name}</p>
                  <p className="job-desc">
                    {job.job_description.slice(0, 90)}...
                  </p>
                  <div className="job-details">
                    <span>💼 {job.work_time}</span>
                    <span>📍 {job.work_location}</span>
                  </div>
                  <div className="job-salary">
                    💰 {job.min_salary} - {job.max_salary}
                  </div>

                  <div className="job-list-btn">
                    <button
                      className="apply-btn"
                      onClick={() => handleApply(job._id)}
                      disabled={appliedJobs[job._id]} // ✅ disable only clicked job
                    >
                      {appliedJobs[job._id] ? "Applied " : "Apply Now"}
                    </button>
<a href={`/job/get/${job._id}`}>

                  <div className="job-list-btn">
                    <button className="apply-btn" >Details</button>
                    </div>
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%" }}>
              No jobs available
            </p>
          )}
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default SearchBar;
