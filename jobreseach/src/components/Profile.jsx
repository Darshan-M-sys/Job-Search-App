import React from 'react'
import "./profile.css"
import seeker from "../components/images/jobSeeker.png"
import employer from "../components/images/Employer.png"
import company from "../components/images/comLogo.png"
import { FaArrowLeft } from "react-icons/fa6";
import {Link} from "react-router-dom"
import Footer from './Footer'
const Profile = () => {
  return (
    <>
    <div className="Profile-container"  >
     <Link to="/"> <div className="back-btn" >
        <FaArrowLeft style={{color:"black"}}  className="back-btn-icon"/>
      </div></Link>
      <div className="profile-header">
    <img src={company} alt="company logo" />
    <h1>WELCOME TO <span className="span">JOBSCOPE</span></h1>
      </div>
      <div data-aos="fade-right" className="greeting-msg">
        We’re excited to have you on board. Complete your profile to unlock opportunities that match your skills and career goals. Let’s get you hired!
      </div>
       <h1 className="choose-msg">Choose Your domains and create </h1>
      <div>
        <div className="profile-card">
        <div className="profile-seeker-card" data-aos="fade-right" >
          <h1>Seeker</h1>
          <img src={seeker} alt="seeker" />
          <p>You’ve just taken the first step toward your dream career.
Complete your profile to showcase your skills, experience, and goals — and let top employers find you!</p><Link to="/seekerProfile">
<button>Create Profile</button></Link>
        </div>
        <div data-aos="fade-left" className="profile-seeker-card">
          <h1>Employer</h1>
          <img src={employer} alt="employer" />
          <p>We’re excited to have you onboard. Create your company profile, post job openings, and start connecting with talented candidates who match your needs.</p>
        <Link to="/employer/profile" > <button>Create Profile</button></Link>
        </div>
    
        </div>
    
      </div>
      
    </div>
    <Footer/>
    </>
  )
}

export default Profile
