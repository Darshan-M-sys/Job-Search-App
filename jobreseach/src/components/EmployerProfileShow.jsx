import React, { useEffect, useState } from 'react'
import "./profile.css"
import company from "../components/images/comLogo.png"
import profile_img from "../components/images/profile.png"
import { FaArrowLeft } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import axios from "axios"
import Footer from './Footer';
const EmployerProfileShow = () => {
  const [data,setData]=useState({})
  useEffect(()=>{
handleProfile()
  },[])
  const handleProfile=()=>{
axios.get("http://localhost:5000/user/employer",{withCredentials:true})
.then((res)=>{setData(res.data.data)
})
.catch((err)=>console.log(err))
  }
  return (
    <>
    <div className="profile-show">
         <Link to="/"> <div className="back-btn" >
        <FaArrowLeft style={{color:"black"}}  className="back-btn-icon"/>
      </div></Link>
      <div className="profile-header">
    <img src={company} alt="company logo" />
    <h1>WELCOME TO <span className="span">JOBSCOPE</span></h1>
      </div>
      <h1 className="greet-msg">Hi {data.company_name}, Your Profile </h1>


      <div className="profile-show-card">
        <img src={data.image_url?data.image_url:profile_img} alt="profile-img" />
<h1>Company Name: {data.company_name}</h1>
<p>Company Address:{data.address}</p>

<h2>Company Mission: {data.company_mission}</h2>
<h3>{data.bio}</h3>
<h2>Past and current workers:{data.past_workers}</h2>
<h4>Company Type{data.company_type}</h4>
<h5 style={data.awards?{display:"block"}:{display:"none"}}>Awards:{data.awards}</h5>
<h6>Work Location: {data.work_location}</h6>
<p>Company Level : {data.level}</p>
<p>Company Branch : {data.branch}</p>
<br/>
<h4><strong>Job Posted {data.jobs?data.jobs.length:[]}</strong></h4>
<div style={{textAlign:"left"}} >
<Link to="/employer/profile/update"><button className="submit">
        edit
      </button>
      </Link>
      </div>
</div>


    
    </div>
    <Footer/>
    </>
  )
}

export default EmployerProfileShow
