import React from "react";
import "./employer.css";
import company from "./images/comLogo.png";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Footer from "./Footer";

const EmployerPage = () => {
  return (
    <>
    <div className="employer-page">
  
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

      {/* Quote Section */}
      <section className="quote-section">
        <h2 className="quote">
          “Great companies are built by great people — hire with vision, lead with purpose.”
        </h2>
        <p className="quote-author">— JOBSCOPE Team</p>
      </section>

      {/* Employer Info Section */}
      <section className="employer-info">
        <h2>For Employers</h2>
        <p>
          JOBSCOPE helps you find the right talent faster and smarter. Post your job openings, 
          review applications effortlessly, and connect with skilled professionals from across the globe. 
          Our platform empowers companies to build diverse and high-performing teams that drive innovation.
        </p>
        <p>
          Whether you’re a startup or an enterprise, JOBSCOPE provides tools to streamline your hiring 
          process — all in one place. 
        </p>
        <Link to="/profile">
          <button className="employer-btn">Start Hiring Today</button>
        </Link>
      </section>


    </div> <Footer/>
    </>
  );
};

export default EmployerPage;
