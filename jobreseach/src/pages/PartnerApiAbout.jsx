import React from "react";

import { FaGlobe, FaSearch, FaHandshake } from "react-icons/fa";
import "../components/partnerApiAbout.css"
import Footer from "../components/Footer";

const PartnerApiAbout = () => {
  return (
    <>
    <div className="about-container">
      <h1 className="about-title">About PartnerAPI Jobicy</h1>
      <p className="about-subtitle">
        PartnerAPI Jobicy connects developers, professionals, and companies
        through real-time job data powered by the Jobicy REST API.
      </p>

      <div className="about-section">
        <h2>🌐 What Is Jobicy?</h2>
        <p>
          <strong>Jobicy</strong> is a global remote job platform that helps
          companies find top talent and professionals find their dream remote
          jobs. It offers a public API that delivers structured, up-to-date job
          listings across various industries and skill levels.
        </p>
      </div>

      <div className="about-section">
        <h2>💼 What Is PartnerAPI?</h2>
        <p>
          <strong>PartnerAPI</strong> is a React-based web app that integrates
          with the Jobicy API to display job listings in a modern, user-friendly
          interface. Users can search for jobs by title, company, or location,
          and apply directly via Jobicy.
        </p>
      </div>

      <div className="about-features">
        <div className="feature-card">
          <FaGlobe className="feature-icon" />
          <h3>Global Jobs</h3>
          <p>
            Browse thousands of remote jobs across multiple countries and
            industries.
          </p>
        </div>

        <div className="feature-card">
          <FaSearch className="feature-icon" />
          <h3>Smart Search</h3>
          <p>
            Filter jobs easily by company, role, or location with a responsive
            search bar.
          </p>
        </div>

        <div className="feature-card">
          <FaHandshake className="feature-icon" />
          <h3>Direct Apply</h3>
          <p>
            Go straight to the employer’s site or Jobicy link to submit your
            application.
          </p>
        </div>
      </div>

      <div className="about-section">
        <h2>🧭 Mission</h2>
        <p>
          Our mission is to make job discovery simple, transparent, and
          accessible to everyone by using open data and modern web technologies.
        </p>
      </div>

     
    </div>
     <Footer/>
     </>
  );
};

export default PartnerApiAbout;
