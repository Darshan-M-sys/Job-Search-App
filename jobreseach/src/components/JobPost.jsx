import React, { useRef, useState, useEffect } from "react";
import "./profile.css";
import company from "../components/images/comLogo.png";
import { FaArrowLeft } from "react-icons/fa6";
import { MdCloudUpload } from "react-icons/md";
import profile_img from "../components/images/jobrelated.png";

import axios from "axios";
import { Link } from "react-router-dom";
import Footer from "./Footer";
const JobPost= () => {
  const [replay,setReplay]=useState("")
  const [file, setFile] = useState(null);
  const [jobTitle,setJobTitle]=useState("")
  const [company_name,setCompany_name]=useState("")
  const [job_experts,setJob_experts]=useState("")
  const [job_description,setJob_description]=useState("")
  const [max_salary,setMax_salary]=useState("")
  const [work_location,setWork_location]=useState("")
  const [skills_required,setSkills_required]=useState("")
  const [min_salary,setMin_salary]=useState("")
  const [work_time,setWork_time]=useState("")
  const [job_vacancy,setJob_vacancy]=useState("")
 
  const [preview, setPreview] = useState("");
  const imageRef = useRef(null);

  
  const handleClick = () => {
    imageRef.current.click();
  };


  useEffect(() => {
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
    return () => URL.revokeObjectURL(imageUrl);
  }, [file]);


  const handleProfile=(e)=>{
    e.preventDefault()

    if(jobTitle===""||job_description===""||skills_required===""||work_location==="" ||min_salary===""){
      return alert("please fill important fields")
    }
    const formData=new FormData()
    formData.append("file",file)
    formData.append("job_title",jobTitle)
    formData.append("company_name",company_name)
    formData.append("job_experts",job_experts)
    formData.append("job_description",job_description)
    formData.append("work_location",work_location)
    formData.append("max_salary",max_salary)
    formData.append("work_time",work_time)
    formData.append("skills_required",skills_required)
    formData.append("min_salary",min_salary)
    formData.append("job_vacancy",job_vacancy)
    setReplay("please wait we are processing")
    axios.post("http://localhost:5000/job/post",formData,{withCredentials:true}).then((res)=>setReplay(res.data.msg))
    .catch((err)=>console.log(err))
  }
  return (
    <form>
    <div className="seeker-profile-container">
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
      <div className="create-profile-title">Create Job</div>
      <div className="seeker-profile-inputs-container">
        <div className="profile-image">
          <label htmlFor="profile-image">Upload  Job related Image</label>
          <input
            type="file"
            ref={imageRef}
            onChange={(e) => setFile(e.target.files[0])}
            accept="image/*"
            style={{ display: "none" }}
          />
          <img
            src={preview || profile_img}
            alt="profile"
            className="profile-preview"
          />
<div className="upload-btn" onClick={handleClick}>
            <MdCloudUpload className="upload-icon" size={40} color="#007bff" />
       <div>
        <div>
          </div>
          </div>
         </div>
          </div  >
          <div  data-aos="fade-right" className="f-l-inputs-container">
        <div >
        <label htmlFor="Job title">Job Title</label>
        <input type="text" placeholder="Full stack developer" onChange={(e)=>setJobTitle(e.target.value)} required/>
        </div>
        <div>
          <label htmlFor="Company Name">Company full Name</label>
          <input type="text" placeholder="Microsoft" onChange={(e)=>setCompany_name(e.target.value)} />
        </div>
      </div>

       <div  data-aos="fade-right"className="single-input">
        <label htmlFor="job experts">Job Experts</label>
        <input type="text" placeholder="Senior fresher" onChange={(e)=>setJob_experts(e.target.value)} />
       </div>
       <div className="single-input">
        <label htmlFor="job_description" >Job Description</label>
        <textarea  style={{height:"200px"}} onChange={(e)=>setJob_description(e.target.value)} type="text"  placeholder="need for full stack developers who handle both and create responsive apps.."/>
       </div>

       <div data-aos="fade-right" className="single-input">
        <label htmlFor="work location"> Work Location </label>
        <input type="text"  onChange={(e)=>setWork_location(e.target.value)}placeholder="karnataka(state),Bangalore(city),village"/>
       </div>

       <div data-aos="fade-right" className="f-l-inputs-container">
        <div data-aos="fade-left">
          <label htmlFor="max salary"> Maximum Salary</label>
          <input type="text" onChange={(e)=>setMax_salary(e.target.value)}  placeholder="50k"/>
        </div>
        <div data-aos="fade-left" >
          <label htmlFor="minimum salary"> Minimum Salary</label>
          <input type="text" onChange={(e)=>setMin_salary(e.target.value)} placeholder="20K"/>
        </div>
       </div>
      
  
        <div>
          <div data-aos="fade-left"className="single-input">
            <label htmlFor="work time">Work Time</label>
            <input onChange={(e)=>setWork_time(e.target.value)} type="text" placeholder="full time /part time / internship"/>
          </div>
          <div data-aos="fade-right" className="single-input">
            <label htmlFor="job-vacancy">Job Vacancy</label>
            <input   onChange={(e)=>setJob_vacancy(e.target.value)}  placeholder='1000 vacancy' type="text" />
          </div>
        </div>
        <div className="single-input">
          <label htmlFor="skills required">Skills Required</label>
          <input type="text" onChange={(e)=>setSkills_required(e.target.value)}  placeholder="web development  SDLC , HTML CSS NODE.JS MONGODB JAVASCRIPT"/>
        </div>
 <h1 className="replay">{replay}</h1>
        <button  onClick={handleProfile}className="submit">Submit</button>
        
      </div>
    </div>
    <Footer/>
    </form>
  );
};

export default  JobPost;
