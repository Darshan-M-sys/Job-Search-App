import React, { useEffect, useState } from 'react';
import "./searchbar.css";
import "./partnerApiEmployer.css"

import { IoBag } from "react-icons/io5";
import axios from "axios";
import parse from "html-react-parser";
import QuinStreet from "./images/Quinstreet.png";
import Meta from "./images/Meta.png";
import Mercery from "./images/Mercry.png";
import Kubikware from "./images/Kubikware.png";
import Hilton from "./images/Hilton.png";
import Natera from "./images/Natera.png";
import logo from "./images/com.png";
import Claritev from "./images/Claritev.png";
import Monzo from "./images/Monzo.png";
import HappyRobot from "./images/HappyRobot.png";
import Bark from "./images/Bark.png";
import Homeward from "./images/Homeward.png";
import Genpact from "./images/Genpact.png";
import Smartsheet from "./images/Smartsheet.png";
import TechMagic from "./images/TechMagic.png";
import Twilio from "./images/Twilio.png";
import Vonage from "./images/Vonage.png";
import Feedzai from "./images/Feedzai.png";
import V7 from "./images/V7.png";
import Deel from "./images/Deel.png";
import Sierra from "./images/Sierra.png";
import Cint from "./images/Cint.png";
import Footer from './Footer';

const PartnerSearchBar = () => {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [role, setRole] = useState("");

  const obj = {
    Meta: Meta,
    QuinStreet: QuinStreet,
    Mercury: Mercery,
    Hilton: Hilton,
    Natera: Natera,
    Kubikware: Kubikware,
    Claritev: Claritev,
    Monzo: Monzo,
    HappyRobot: HappyRobot,
    Bark: Bark,
    Homeward: Homeward,
    Genpact: Genpact,
    Smartsheet: Smartsheet,
    TechMagic: TechMagic,
    Twilio: Twilio,
    Vonage: Vonage,
    Feedzai: Feedzai,
    V7: V7,
    Deel: Deel,
    Sierra: Sierra,
    Cint: Cint
  };


  const handleAPI = () => {
    axios.get("http://localhost:5000/api/data", { headers: { method: "GET" } })
      .then((res) => {
        setData(res.data.jobs);
        setFiltered(res.data.jobs); 
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    handleAPI();
  }, []);

  
  const handleFilter = () => {
    const result = data.filter((item) => {
      const matchRole = item.companyName.toLowerCase().includes(role.toLowerCase()) ||
                        item.jobTitle.toLowerCase().includes(role.toLowerCase());
    
      return matchRole;
    });
    setFiltered(result);
  };

  return (
    <div >
    
      <div style={{ marginTop: "10px" }} className="search-bar-container">
        <div className="search search-bar1-container">
         
          <input className="input-search-bar"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="job title, industry, company?"
          />
          <p><IoBag className="search-bar-icons" /></p>
        </div>
        <div className=" search search-bar-btn">
          <button onClick={handleFilter}>Search Job</button>
        </div>
      </div>

<div className="job-container" >
      <div className="job-partner-api-container" style={filtered.length<1?{background:"none",border:"none"}:{}}>
        {filtered.length<1? (<center>
    <div className="animation">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
    </center>):
          filtered.map((item, index) => (
          <div key={index} className="data-container" >
            <div>
              <h2 className="job-title">{item.companyName}</h2>
              <img className="com-image" src={obj[item.companyName] || logo} alt={item.companyName} />
              <p className="job-title"><u>Job-{item.jobTitle}</u></p>
              <p className="job-industry">Job Industry: {item.jobIndustry}</p>
              <div className="job-pp">

              <p className="job-place">Place: {item.jobGeo}</p>
              <p className="job-period">Job Period: {item.jobType}</p>
              </div>
              <p className="job-level">Job Level: {item.jobLevel}</p>
              <p className="job-excerpt">{parse(item.jobExcerpt)}</p>
              <p className="job-pd">Published Date: {new Date(item.pubDate).toISOString()}</p>
              {item.salaryMin&&
              <div className="job-salary">
              <p>Min Salary: {item.salaryMin}</p>
              <p>Max Salary: {item.salaryMax}</p>
              </div>
}
              <div className="job-apply-btns">
                <a href={item.url} target="_blank" rel="noreferrer">
                  <button className="job-apply-btn">Apply Link</button>
                </a>
                <button className="job-detail-btn">Detail</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default PartnerSearchBar;
