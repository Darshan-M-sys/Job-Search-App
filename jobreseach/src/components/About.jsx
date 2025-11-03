import React from "react";
import "./about.css"; // import the CSS file
import Footer from "./Footer";
import { Link } from "react-router-dom";
import company from "./images/comLogo.png"
import { FaArrowLeft } from "react-icons/fa";
const About = () => {
  return (
    <>
       <Link to="/"> 
      <div className="back-btn" >
        <FaArrowLeft style={{color:"black"}}  className="back-btn-icon"/>
      </div></Link>
      <div className="profile-header">
    <img src={company} alt="company logo" />
    <h1>WELCOME TO <span className="span">JOBSCOPE</span></h1>
      </div>
    <div className="about-container">
      
      <h1 className="about-title">About JOBScope</h1>
      <p className="about-description">
        JOBScope is a modern job portal that connects talented job seekers with
        leading companies. We make the hiring process simple, transparent, and
        efficient — helping people find their dream jobs and businesses build
        great teams.
      </p>

      <div className="about-grid">
        <div className="about-card">
          <h3 className="about-card-title">Our Mission</h3>
          <p className="about-card-text">
            To bridge the gap between employers and job seekers through
            technology and trust.
          </p>
        </div>

        <div className="about-card">
          <h3 className="about-card-title">Our Vision</h3>
          <p className="about-card-text">
            Empower every professional to find meaningful work and grow in their
            career journey.
          </p>
        </div>

        <div className="about-card">
          <h3 className="about-card-title">Why JOBScope?</h3>
          <p className="about-card-text">
            Verified employers, smart job matching, and career growth tools — all in one place.
          </p>
        </div>
      </div>

  
    </div>
    <Footer/>
    </>
  );
};

export default About;
