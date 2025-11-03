import React, { useState, useEffect } from "react";
import "./profile.css";
import "./dashboard.css";
import { FaUsers, FaBriefcase, FaClipboardList, FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import company from "./images/comLogo.png";
import Footer from "./Footer";
import axios from "axios";

const EmployerDashboard = () => {
  const [data, setData] = useState([]);
  const [showing,setShowing]=useState(false);
  const [jobApplicants, setJobApplicants] = useState({});
  const [seeker,setSeeker]=useState({});

  // ✅ Fetch data once
  useEffect(() => {
    handleData();
  }, []);

  const handleData = () => {
    axios
      .get("http://localhost:5000/applicants", { withCredentials: true })
      .then((res) => {
        const responseData = res.data.data || [];
        setData(responseData);

        const grouped = {};
        responseData.forEach((item) => {
          const jobId = item.job?._id;
          const jobTitle = item.job?.job_title || "Unknown Job";
          if (!grouped[jobId]) {
            grouped[jobId] = { jobTitle, count: 0 };
          }
          grouped[jobId].count++;
        });

        setJobApplicants(grouped);
     
      })
      .catch((err) => console.log(err));
  };


  useEffect(()=>{
handleSeeker()
  },[showing])

const handleSeeker=(id)=>{
  axios.get(`http://localhost:5000/seeker/${id}`,{withCredentials:true})
  .then((res)=>
  {  setShowing(true)
    setSeeker(res.data?.data)
 
  }).catch((err)=>console.log(err))
}



const handleLogout=()=>{
  axios.post("http://localhost:5000/user/logout",{},{withCredentials:true}).then((res)=>console.log(res.data.msg)).catch((err)=>console.log(err))
}

  return (
    <>
      <div className="employer-dashboard">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <img src={company} alt="Company Logo" />
            <h2>JobScope</h2>
          </div>
          <ul className="sidebar-menu">
            <li><Link to="/employer/dashboard"><FaClipboardList /> Dashboard</Link></li>
            <li><Link to="/job/show"><FaBriefcase /> My Jobs</Link></li>
         
            <li><Link to="/employer/profile/show"><FaClipboardList /> Profile</Link></li>
            <li onClick={handleLogout}><FaSignOutAlt /> Logout</li>
          </ul>
        </aside>

        {/* Main Content */}
        <div className="main-content">
          <section className="dashboard-stats">
            <div className="stat-card">
              <h3>Total Jobs Posted</h3>
              <p>{Object.keys(jobApplicants).length}</p>
            </div>
            <div className="stat-card">
              <h3>Applications Received</h3>
              <p>{data.length}</p>
            </div>
            <div className="stat-card">
              <h3>Shortlisted Candidates</h3>
              <p>8</p>
            </div>
            <div className="stat-card">
              <h3>Interviews Scheduled</h3>
              <p>5</p>
            </div>
          </section>

          {/* ✅ Dynamic Applicants Table */}
          <section className="dashboard-content">
            <h2>Job Applications Summary</h2>
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Applicants</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(jobApplicants).map((job, index) => (
                  <tr key={index}>
                    <td>{job.jobTitle}</td>
                    <td>{job.count}</td>
                    <td><span className="status active">Active</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Optional: Show applicant names below */}
          <div className="applicant-list">
            <h3>Recent Applicants</h3>
            {data.map((item, index) => (
              <div key={index} className="applicant-item">
                <p><strong>{item.seeker?.firstname} {item.seeker?.lastname}</strong> applied for <em>{item.job?.job_title}  </em>
                  <a href="#Seeker" > <button      onClick={()=>handleSeeker(item.seeker?._id)}className="btn">Applier</button></a></p>
              </div>
            ))}
          </div>

       
        </div>
      </div>
      <br/>
        {showing && (<div  id="Seeker" className="seeker-profile-show">
<h1>{seeker?.firstname} {seeker?.lastname}</h1>
<img src={seeker?.image_url} alt={seeker?.firstname} />
<p>{seeker?.bio}</p>
<p>{seeker?.email}</p>
<p>{seeker?.address}</p>
<p>{seeker?.phone}</p>
<p>{seeker?.jobrole}</p>
<p>{seeker?.skills}</p>
<p>{seeker?.companyinterested}</p>

         </div>)}

      <Footer />
    </>
  );
};

export default EmployerDashboard;
