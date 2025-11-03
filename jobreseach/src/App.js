import React, { useEffect } from 'react'
import Home from './pages/Home'
import {Route, Routes} from "react-router-dom"
import JobResearch from './pages/JobResearch'
import PartnerApiAbout from './pages/PartnerApiAbout'

import PartnerAPIEmployers from './pages/PartnerAPIEmployers'

import Register from './components/Register'
import Login from './components/Login'
import Profile from './components/Profile'
import SeekerProfile from './components/SeekerProfile'
import AOS from "aos";
import "aos/dist/aos.css";
import SeekerProfileShow from './components/SeekerProfileShow'
import SeekerProfileUpdate from './components/SeekerProfileupdate'
import EmployerProfile from './components/EmployerProfile'
import EmployerProfileShow from './components/EmployerProfileShow'
import EmployerProfileUpdate from './components/EmployeeProfileUpdate'
import EmployerDashboard from './components/EmployerDashboard'
import JobPost from './components/JobPost'
import JobShow from './components/JobShow'
import About from './components/About'
import JobDetail from './components/JobDetail'
import EmployerPage from './components/EmployerPage'
const App = () => {
  useEffect(()=>{
    AOS.init({
      duration:1000,
      once:true,
    });
  })
  return (
    <div>
      <Routes>
        <Route path="/" element={ <Home/>}/>
        <Route path="/Jobresearch/partners" element={ <JobResearch/>}/>
        <Route path="/Jobresearch/partners/about" element={ <PartnerApiAbout/>}/>
        <Route path="/Jobresearch/partners/employers" element={ <PartnerAPIEmployers/>}/>
      
        <Route path="/register" element={ <Register/>}/>
        <Route path="/login" element={ <Login/>}/>
        <Route path="/seekerProfile" element={ <SeekerProfile/>}/>
        <Route path="/profile" element={ <Profile/>}/>
        <Route path="/profile/show" element={ <SeekerProfileShow/>}/>
        <Route path="/profile/update" element={ <SeekerProfileUpdate/>}/>
        <Route path="/employer/profile" element={ <EmployerProfile/>}/>
        <Route path="/employer/profile/update" element={ <EmployerProfileUpdate/>}/>
        <Route path="/employer/profile/show" element={ <EmployerProfileShow/>}/>
        <Route path="/employer/dashboard" element={ <EmployerDashboard/>}/>
        <Route path="/job/post" element={ <JobPost/>}/>
        <Route path="/job/show" element={ <JobShow/>}/>
        <Route path="/about" element={ <About/>}/>
        <Route path="/job/get/:id" element={ <JobDetail/>}/>
        <Route path="/employers" element={ <EmployerPage/>}/>
      
      </Routes>
    </div>
  )
}

export default App
