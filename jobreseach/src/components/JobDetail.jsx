import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import company from "./images/comLogo.png"
import { FaArrowLeft } from 'react-icons/fa'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import "./detail.css"
import jobRelated from "./images/jobrelated.png"
import Footer from './Footer'
const JobDetail = () => {
  const [data,setData]=useState({})
  const [profile,setProfile]=useState({})
  const [show,setShow]=useState(false)
const {id}=useParams()
useEffect(()=>{
Handeljob()
},[])
 const Handeljob=()=>{
  axios.get(`http://localhost:5000/job/get/${id}`,{withCredentials:true}).then((res)=>{
setData(res.data.data)

  }).catch((err)=>console.log(err))
 }
 const HandleApply=()=>{
  axios.post( `http://localhost:5000/api/apply/${id}`,{},{withCredentials:true}).then((res)=>
  alert(res.data.msg)).catch((err)=>console.log(err))
 }

useEffect(()=>{
handleProfile()
},[data.employerId])
const handleProfile=()=>{
  axios.get(`http://localhost:5000/user/employer/${data.employerId}`,{withCredentials:true})
  .then((res)=>{
    setProfile(res.data.data)
    console.log(res.data.data)
  })
  .catch((err)=>console.log(err))
}
const handleShow=()=>{
if(!show){
  setShow(true)
}else{
  setShow(false)
}
}

  return (
    <div >
     <Link to="/">  <div className="back-btn">
        <FaArrowLeft className="back-btn-icon" />
      </div>
      </Link>
      <div className="profile-header">
        <img src={company} alt="company logo" />
        <h1>
          WELCOME TO <span className="span">JOBSCOPE</span>
        </h1>
      </div>
      <div className="job-card-container">
        <h1>{data.job_title|| ""}</h1>
        <img src={data.image_url|| jobRelated } alt={data.company_name} />
        <p>{data.company_name|| ""}</p>
        <p>{data.skills_required}</p>
        <p>{data.job_experts}</p>
        <p>{data.job_description}</p>
     
     <p><span>{data.max_salary}</span><span>{data.min_salary}</span></p>
     <p>{data.job_vacancy}</p>
     <p>{data.work_time}</p>
     <div className="jobDetail-btns">
     <button onClick={HandleApply} className="job-btn">Apply Now</button>
     <button onClick={handleShow} className="job-btn">See Employer</button>
     </div>
      </div>

{show && ( <div className="profile-container-show">
        <h1>{profile?.company_name}</h1>
        <img src={profile?.image_url || null} alt={profile?.company_name} />
        <p>{profile?.bio}</p>
        <p>{profile?.company_type}</p>
        <p>{profile?.address}</p>
        <p>{profile?.level}</p>
        <p>{profile?.past_workers}</p>
        <p>{profile?.work_location}</p>
      </div>)
}
      <Footer/>
    </div>
  )
}

export default JobDetail
