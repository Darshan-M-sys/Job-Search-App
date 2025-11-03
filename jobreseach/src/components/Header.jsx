import React, { useEffect, useRef, useState } from 'react'
import "./header.css"
import comLogo from "./images/comLogo.png"
import { HiMenu } from "react-icons/hi";
import { Link } from 'react-router-dom';
import axios from 'axios';

const Header = () => {
  const [username,setUsername]=useState("")
  const [login,setLogin]=useState(false)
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
const HandleAuth=()=>{
  axios.get("http://localhost:5000/user/login",{withCredentials:true})
  .then((res)=>{
    setUsername(res.data.username)
    setLogin(true)
  })
  .catch((err)=>console.log(err))
}
useEffect(()=>{
  HandleAuth()
},[])


const HandleLogout=()=>{
  axios.post("http://localhost:5000/user/logout",{},{withCredentials:true}).then((res)=>console.log(res.data.msg)).catch((err)=>console.log(err))
  window.location.reload()
}


const [data,setData]=useState(false)
  useEffect(()=>{
handleProfile()
  },[])
  const handleProfile=()=>{
axios.get("http://localhost:5000/user/seekerProfile",{withCredentials:true})
.then((res)=>{setData(true)
})
.catch((err)=>console.log(err))
  }


    const [EmployerData,setEmployerData]=useState(false)
  useEffect(()=>{
handleEmployer()
  },[])

  const handleEmployer=()=>{
axios.get("http://localhost:5000/user/employer",{withCredentials:true})
.then((res)=>{
  setEmployerData(true)

})
.catch((err)=>console.log(err))
  }
  return (
<header>
  <div className="header-container">
    <div className="menu">
      <div onClick={toggle} className="menu-icon">
        <HiMenu />
      </div>
      <div ref={menu} className="menu-list">
        <h1>developer</h1>
   
       <a href="/"> <h1>Home</h1></a>
      <a href="/about"><h1>About</h1></a> 
    <Link to="/jobresearch/partners"><h1>Partner API</h1> </Link> 
    <Link to="/employer/dashboard"><h1>Dashboard</h1></Link> 
{!EmployerData && !data && (
  <Link to="/profile">
    <h1>Profile</h1>
  </Link>
)}

{data && !EmployerData && (

  <Link to="/profile/show">
    <h1>Profile</h1>
  </Link>
)}

{EmployerData && !data && (

  <Link to="/employer/profile/show">
    <h1>Profile</h1>
  </Link>
)}
        <h1 style={login?{display:"block"}:{display:"none"}} onClick={HandleLogout} className="logout">Logout</h1>
    
   <a href="https://darshan-m-sys.github.io/portfolio/">    <h1>developer</h1></a> 
      
      </div>
    </div>
    <div className="com-logo">
<img  src={comLogo} alt="company-header-brand" />
    </div>
     <div className="post-job-header-container hidden">
<Link to="/job/post"  >    <h5> post a job</h5>
     </Link>
      <p>post</p>
    </div>
    <div className="post-job-header-container hidden">
      <h5> Help center</h5>
     
      <p>Help</p>
    </div>
    <div className="post-job-header-container ">
      <h5> Employers</h5>
     
      <p>Employer</p>
    </div>
    <Link to="/login">
<div className="login-header-container">
 {!login ?"Login" :username}
</div>
</Link>
<Link to="/register">
<div  style={login?{display:"none"}:{display:"block"}} className="signup-header-container">
  Signup
</div>
</Link>


  </div>
 
</header>
  )
}
export default Header
