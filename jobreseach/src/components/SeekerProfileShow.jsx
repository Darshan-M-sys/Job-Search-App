import React, { useEffect, useState } from 'react'
import "./profile.css"
import company from "../components/images/comLogo.png"
import profile_img from "../components/images/profile.png"
import { FaArrowLeft } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import axios from "axios"
import Footer from './Footer';
const SeekerProfileShow = () => {
  const [data,setData]=useState({})
  useEffect(()=>{
handleProfile()
  },[])
  const handleProfile=()=>{
axios.get("http://localhost:5000/user/seekerProfile",{withCredentials:true})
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
      <h1 className="greet-msg">Hi {data.firstname}, Your Profile </h1>
      <div className="profile-show-card">
        <img src={data.image_url?data.image_url:profile_img} alt="profile-img" />
<h1><span> Hi, I'm</span> {data.firstname} {data.lastname}.</h1>
<p>I'm from {data.address}-{data.postalcode}</p>

<h2>My Mail Id- {data.email}</h2>
<h3>{data.bio}</h3>

<h4>{data.education}</h4>
<h5 style={data.companyinterested?{display:"block"}:{display:"none"}}> Dream Company is {data.companyinterested}</h5>
<h6>I, Have Skills Like {data.skills}</h6>
<p>Mobile 91+{data.phone}</p>
<br/>
<h4><strong>Job Applied {data.applications?data.applications.length:[]}</strong></h4>
<div style={{textAlign:"left"}} >
<Link to="/profile/update"><button className="submit">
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

export default SeekerProfileShow
