import React, { useState } from 'react'
import comLogo from "../components/images/comLogo.png"
import { MdEmail } from "react-icons/md";
import { HiOutlineArrowLeft } from "react-icons/hi";
import "./register.css"
import { IoEye } from "react-icons/io5";
import { FaUserAlt } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import axios from 'axios';
import { Link } from 'react-router-dom';
import Footer from './Footer';
const Register = () => {
  const [username,setUserName]=useState("")
  const[email,setEmail]=useState("")
  const [password,setPassword]=useState("")
const [replay,setReplay]=useState("")


 const HandleRegister=()=>{
if(username===""|| password===""||email===""){
return  alert("please fill all fields")
}

axios.post("http://localhost:5000/user/register",{username, email,password},{withCredentials:true}).then((res)=>setReplay(res.data.msg))
.catch((err)=>console.log(err))
 }
  const [hide,setHide]=useState(false);
  const change=()=>{
    if(!hide){
      setHide(true)
    }
    else{
      setHide(false)
    }
  }
  return (
    <>
    <div className="register-container">
      <div className="register-text">
     <Link to="/Home"><span><HiOutlineArrowLeft /></span></Link>
        Register Here
      </div>
      <div className="register-header">
        <img src={comLogo} alt={"comLogo"}/>
        <h1>WELCOME TO <span className="job-scope">JOBSCOPE</span></h1>
      </div>
      <div className="register-inputs-container">
        <input onChange={(e)=>setUserName(e.target.value)} type="text" placeholder='username or company name..'/>
        <div className="register-icons">
          <span className="icons"><FaUserAlt /></span></div>
        <input type="email" onChange={(e)=>setEmail(e.target.value)} placeholder="email.."/>
        <div className="register-icons">
          <span className="icons"><MdEmail /></span></div>
        <input onChange={(e)=>setPassword(e.target.value)} type={hide?"text":"password" }placeholder='password..'/>
        <div className="register-icons"  >
          <span style={{cursor:"pointer"}}  onClick={change}  className="icons" >
            {!hide?<IoIosEyeOff />:   <IoEye />}
          </span></div>
           <p className="have-an-act"> I already have an account?<Link to="/login"> <span>Login</span></Link></p>
        <button onClick={HandleRegister} className="register-btn">Register</button>
   
    <p className="action">{replay}</p>
      </div>
  
    </div>
        <Footer/>
    </>
  )
}

export default Register
