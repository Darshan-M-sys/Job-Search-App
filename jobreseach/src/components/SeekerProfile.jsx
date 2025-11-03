import React, { useRef, useState, useEffect } from "react";
import "./profile.css";
import company from "../components/images/comLogo.png";
import { FaArrowLeft } from "react-icons/fa6";
import { MdCloudUpload } from "react-icons/md";
import profile_img from "../components/images/profile.png";
import axios from "axios";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const SeekerProfile = () => {
  const [replay,setReplay]=useState("")
  const [file, setFile] = useState(null);
  const [firstname,setFirstname]=useState("")
  const [lastname,setLastname]=useState("")
  const [email,setEmail]=useState("")
  const [bio,setBio]=useState("")
  const [phone,setPhone]=useState("")
  const [address,setAddress]=useState("")
  const [skills,setSkills]=useState("")
  const [postal,setPostal]=useState("")
  const [jobRole,setJobRole]=useState("")
  const [companyInterested,setCompanyInterested]=useState("")
  const [education,setEducation]=useState("")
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

    if(firstname===""||email===""||skills===""||address==="" ||phone===""||education===""){
      return alert("please fill important fields")
    }
    const formData=new FormData()
    formData.append("file",file)
    formData.append("firstname",firstname)
    formData.append("lastname",lastname)
    formData.append("bio",bio)
    formData.append("companyinterested",companyInterested)
    formData.append("email",email)
    formData.append("phone",phone)
    formData.append("jobrole",jobRole)
    formData.append("education",education)
    formData.append("skills",skills)
    formData.append("postalcode",postal)
    formData.append("address",address)
    setReplay("please wait we are processing")
    axios.post("http://localhost:5000/user/seekerProfile",formData,{withCredentials:true}).then((res)=>setReplay(res.data.msg))
    .catch((err)=>console.log(err))
  }
  return (
    <>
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
      <div className="create-profile-title">Create Profile</div>
      <div className="seeker-profile-inputs-container">
        <div className="profile-image">
          <label htmlFor="profile-image">Upload your Profile Image</label>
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
        <label htmlFor="first name">First Name</label>
        <input type="text" placeholder="John" onChange={(e)=>setFirstname(e.target.value)} required/>
        </div>
        <div>
          <label htmlFor="last name">Last Name</label>
          <input type="text" placeholder="Dee" onChange={(e)=>setLastname(e.target.value)} />
        </div>
      </div>

       <div  data-aos="fade-right"className="single-input">
        <label htmlFor="email">Email Address</label>
        <input type="email" placeholder="johndee@gmail.com" onChange={(e)=>setEmail(e.target.value)} />
       </div>
       <div className="single-input">
        <label htmlFor="bio" >Bio</label>
        <input  onChange={(e)=>setBio(e.target.value)} type="text"  placeholder="Passionate about turning ideas into functional web apps."/>
       </div>

       <div data-aos="fade-right" className="single-input">
        <label htmlFor="address">Address </label>
        <input type="text"  onChange={(e)=>setAddress(e.target.value)}placeholder="karnataka(state),Bangalore(city),village"/>
       </div>

       <div data-aos="fade-right" className="f-l-inputs-container">
        <div data-aos="fade-left">
          <label htmlFor="telephone">Phone No</label>
          <input type="text" onChange={(e)=>setPhone(e.target.value)} maxLength={10} placeholder="91+66-232-312-23"/>
        </div>
        <div data-aos="fade-left" >
          <label htmlFor="postal-code">Postal code</label>
          <input type="text" onChange={(e)=>setPostal(e.target.value)} maxLength={10} placeholder="563114"/>
        </div>
       </div>
       <div data-aos="fade-right" className="single-input">
        <label htmlFor="education">Education Details</label>
        <input onChange={(e)=>setEducation(e.target.value)} type="text" placeholder=" UG BCA BCOM  - PG MCA MCOM " />
       </div>
        
        <div>
          <div data-aos="fade-left"className="single-input">
            <label htmlFor="jobrole">Job Role</label>
            <input onChange={(e)=>setJobRole(e.target.value)} type="text" placeholder="Software engineer"/>
          </div>
          <div data-aos="fade-right" className="single-input">
            <label htmlFor="company-interested">Company Interested</label>
            <input   onChange={(e)=>setCompanyInterested(e.target.value)}  placeholder='Microsoft Google TCS' type="text" />
          </div>
        </div>
        <div className="single-input">
          <label htmlFor="skills">Skills</label>
          <input type="text" onChange={(e)=>setSkills(e.target.value)}  placeholder="web development  SDLC , HTML CSS NODE.JS MONGODB JAVASCRIPT"/>
        </div>
 <h1 className="replay">{replay}</h1>
        <button  onClick={handleProfile}className="submit">Submit</button>
        
      </div>
    </div>
   
    </form>
     <Footer/>
    </>
  );
};

export default SeekerProfile;
