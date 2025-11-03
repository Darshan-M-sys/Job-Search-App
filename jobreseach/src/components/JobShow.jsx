import React, { useEffect, useState } from 'react'
import './profile.css'
import company from './images/comLogo.png'
import { FaArrowLeft } from "react-icons/fa6";
import "./jobshow.css"
import {Link} from "react-router-dom"
import axios from 'axios';
import { MdDelete } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import Footer from './Footer';
const JobShow = () => {

const [data,setData]=useState([])

useEffect(()=>{
handleJob()
},[])
const handleJob=()=>{
  axios.get("http://localhost:5000/job/get",{withCredentials:true}).then((res)=>{
    setData(res.data.data|| [])
  }).catch((err)=>{
    console.log(err);
  })
}


const handleDelete=(jobId)=>{
 axios.delete(`http://localhost:5000/job/delete/${jobId}`,{withCredentials:true}).then((res)=>{

  if(res.data.msg==="Job removed successfully"){
    window.location.reload()
  }
    return alert(res.data.msg)
 }).catch((err)=>console.log(err));
}

  return (
    <div className="job-show-container">
       <Link to="/">
          <div className="back-btn">
            <FaArrowLeft className="back-btn-icon" />
          </div>
        </Link>
        <div className="profile-header">
          <img src={company} alt="company logo" />
          <h1>
            WELCOME TO <span className="span">JOBSCOPE</span>
          </h1>
        </div>
        <div>
          <h1 className="job-show-header">Posted Jobs</h1>
        </div>
        <div className="job-show-card-container">
          {
data.map((item,index)=>(
  <div key={index} className="job-show-card">
    <img src={item.image_url} alt={item.company_name}/>
    <h1>{item.job_title}</h1>
    <h2>{item.skills_required}</h2>
    <p className="description">{item.job_description}</p>
   <div className="salary-container">
    <p>Max Salary ₹{item.max_salary}</p>
    <p>Min Salary ₹{item.min_salary}</p>
    </div>
    <p>Job vacancy {item.job_vacancy}</p>
    <p>Job posted Date {item.postedAt}</p>
    <p>{}</p>
    <div className="job-show-btn">
      <button><FaUsers /> Applicants</button>
      <button onClick={()=>handleDelete(item._id)}><MdDelete /> delete</button>
    </div>
    </div>
))
          }
        </div>
      <Footer/>
    </div>
  )
}

export default JobShow
