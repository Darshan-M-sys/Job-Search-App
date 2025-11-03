import React, { useState } from 'react'
import comLogo from "../components/images/comLogo.png"
import { MdEmail } from "react-icons/md";
import { HiOutlineArrowLeft } from "react-icons/hi";
import "./register.css"
import { IoEye } from "react-icons/io5";

import { IoIosEyeOff } from "react-icons/io";
import axios from 'axios';
import { Link } from 'react-router-dom';

import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
const Login = () => {
  const navigate=useNavigate();
  const[email,setEmail]=useState("")
  const [password,setPassword]=useState("")
const [replay,setReplay]=useState("")
 const HandleRegister=()=>{
if( password===""||email===""){
return  alert("please fill all fields")
}
 

axios.post("http://localhost:5000/user/login",{ email,password},{withCredentials:true}).then((res)=>{setReplay(res.data.msg)
  if(res.data.msg==="User Login successfully"){
    setTimeout(()=>{
  navigate("/")
    },2000)
  
  }
})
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
    <div>
    <div className="register-container">
      <div className="register-text">
     <Link to="/Home"><span><HiOutlineArrowLeft /></span></Link>
        Login Here
      </div>
      <div className="register-header">
        <img src={comLogo} alt={"comLogo"}/>
        <h1>WELCOME TO <span className="job-scope">JOBSCOPE</span></h1>
      </div>
      <div className="register-inputs-container">
        <input type="email" onChange={(e)=>setEmail(e.target.value)} placeholder="email.."/>
        <div className="register-icons">
          <span className="icons"><MdEmail /></span></div>
        <input onChange={(e)=>setPassword(e.target.value)} type={hide?"text":"password" }placeholder='password..'/>
        <div className="register-icons"  >
          <span style={{cursor:"pointer"}}  onClick={change}  className="icons" >
            {!hide?<IoIosEyeOff />:   <IoEye />}
          </span></div>
           <p className="have-an-act"> I don't have an account? <Link to="/register"><span>Register</span> </Link></p>
        <button onClick={HandleRegister} className="register-btn">Login</button>
   
    <p className="action">{replay}</p>
      </div>
  
    </div>
        <Footer/>
    </div>
  )
}

export default Login
