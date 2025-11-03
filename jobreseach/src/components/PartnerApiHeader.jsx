import React, { useEffect, useRef, useState } from 'react'
import "./header.css"
import comLogo from "./images/comLogo.png"
import { HiMenu } from "react-icons/hi";

import { Link } from 'react-router-dom';
import axios from 'axios';
const PartnerApiHeader = () => {
  const [login,setLogin]=useState(false)
  const [username,setUsername]=useState("")
  const [menuShow,setMenuShow]=useState(false);
  const menu=useRef(null);
  const toggle=()=>{
if(!menuShow){
  menu.current.style.left="0px";
  setMenuShow(true)
}else{
 menu.current.style.left="-205px";
  setMenuShow(false)  
}
  }
 useEffect(()=>{
  HandleAuth()
 },[])
  const HandleAuth=()=>{
    axios.get("http://localhost:5000/user/login",{withCredentials:true}).then((res)=>{
      setUsername(res.data.username)
      setLogin(true)
    }).catch((err)=>console.log(err))
  }
  return (

<header>
  <div className="header-container" >
    <div className="menu">
      <div onClick={toggle} className="menu-icon">
        <HiMenu />
      </div>
      <div ref={menu} className="menu-list">
        <Link to="/jobresearch/partners">     <h1>Jobicy</h1></Link> 
    <Link to="/">   <h1>JobScope</h1> </Link> 
      <Link to="/jobresearch/partners/about">        <h1 >About</h1></Link> 
   <Link to="https://jobicy.com">       <h1 className="e-help">Help Center</h1></Link> 
  <a href="https://darshan-m-sys.github.io/portfolio/">    <h1>developer</h1></a> 
      </div>
    </div>
    <div className="com-logo">
<img  src={comLogo} alt="company-header-brand" />
    </div>
    
    <div className="post-job-header-container hidden">
 <a href="https://jobicy.com/">  <h5 > Help center</h5> </a> 
      <p>Help</p>
    </div>
 <div className="post-job-header-container" style={{color:"black"}}>
     <Link to="/jobresearch/partners/employers" > <h5> Employers</h5></Link>
      <p>Employer</p>
    </div>
<Link to="/login"><div className="login-header-container">
 {!login?"Login":username }
</div></Link>
<Link to="/register">
<div style={login?{display:"none"}:{display:"block"}} className="signup-header-container">
  Signup
</div></Link>

  </div>
</header>
  )
}
export default PartnerApiHeader
