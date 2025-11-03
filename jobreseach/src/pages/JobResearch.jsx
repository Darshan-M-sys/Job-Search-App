import React from 'react'

import rapidLogo from "../components/images/rapidlogo.png"
import PartnerSearchBar from '../components/PartnerSearchBar'
import "../components/partnerapi.css"
import PartnerApiHeader from '../components/PartnerApiHeader'


const JobResearch = () => {
  return (
    <div>
   <PartnerApiHeader/>
      <div  className="partner-api-container">
        <div style={{display:'flex',alignItems:"center"}}>
       
          <img  src={rapidLogo} alt="rapid API" />
            <h1> Jobicy</h1>
        </div>
      
<h1> Partner API</h1>
      </div>
      <PartnerSearchBar/>
    </div>
  )
}

export default JobResearch
