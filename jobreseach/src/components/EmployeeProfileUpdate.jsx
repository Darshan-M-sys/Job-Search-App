import React, { useRef, useState, useEffect } from "react";
import "./profile.css";
import company from "../components/images/comLogo.png";
import { FaArrowLeft } from "react-icons/fa6";
import { MdCloudUpload } from "react-icons/md";
import profile_img from "../components/images/profile.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import Footer from "./Footer";
const EmployerProfileUpdate = () => {
  const navigate=useNavigate()
  const [preview ,setPreview]=useState("")
  const [replay,setReplay]=useState("")
  const [file, setFile] = useState(null);
  const [company_name,setCompany_name]=useState("")
  const [company_mission,setCompany_mission]=useState("")
  const [level,setLevel]=useState("")
  const [bio,setBio]=useState("")
  const [company_type,setCompany_type]=useState("")
  const [address,setAddress]=useState("")
  const [past_workers,setPast_workers]=useState("")
  const [awards,setAwards]=useState("")
  const [branch,setBranch]=useState("")
  const [work_location,setWork_location]=useState("")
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

    if(company_name===""||level===""||past_workers===""||address==="" ||company_type===""||branch===""){
      return alert("please fill important fields")
    }
    const formData=new FormData()
    formData.append("file",file)
    formData.append("company_name",company_name)
    formData.append("company_mission",company_mission)
    formData.append("bio",bio)
    formData.append("work_location",work_location)
    formData.append("level",level)
    formData.append("company_type",company_type)
    formData.append("branch",branch)
    formData.append("past_workers",past_workers)
    formData.append("awards",awards)
    formData.append("address",address)
    setReplay("please wait we are processing")
    axios.put("http://localhost:5000/user/employer/update",formData,{withCredentials:true}).then((res)=>{setReplay(res.data.msg)
      if(res.data.msg==="Profile updated successfully"){
        setTimeout(()=>{
   navigate("/employer/profile/show")
        },2000)


      }
    })
    .catch((err)=>console.log(err))
  }
  useEffect(()=>{
 HandleGetData()
  },[])
const HandleGetData=()=>{
  axios.get("http://localhost:5000/user/employer",{withCredentials:true})
  .then((res)=>{
    setAddress(res.data.data.address||"")
    setAwards(res.data.data.awards|| "")
    setCompany_name(res.data.data.company_name || "")
    setBio(res.data.data.bio || "")
    setBranch(res.data.data.branch|| "")
    setCompany_mission(res.data.data.company_mission)
    setCompany_type(res.data.data.company_type|| "")
    setLevel(res.data.data.level)
    setPast_workers(res.data.data.past_workers||"")
    setWork_location(res.data.data.work_location ||"")
    setPreview(res.data.data.image_url || profile_img)
  })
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
      <div className="create-profile-title">Create Profile</div>
      <div className="seeker-profile-inputs-container">
        <div className="profile-image">
          <label htmlFor="profile-image">Upload Company Logo</label>
          <input
            type="file"
            ref={imageRef}
            onChange={(e) => setFile(e.target.files[0])}
            accept="image/*"
            style={{ display: "none" }}
          />
          <img
            src={preview||profile_img}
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
        <label htmlFor="company name">Company Full Name</label>
        <input type="text" value={company_name} placeholder="Microsoft" onChange={(e)=>setCompany_name(e.target.value)} required/>
        </div>
        <div>
          <label htmlFor="company mission">Company Mission</label>
          <input type="text" value={company_mission} placeholder="business Success" onChange={(e)=>setCompany_mission(e.target.value)} />
        </div>
      </div>

       <div  data-aos="fade-right"className="single-input">
        <label htmlFor="level">Company Level</label>
        <input type="level" value={level} placeholder="Start up , average,MNC Company" onChange={(e)=>setLevel(e.target.value)} />
       </div>
       <div className="single-input">
        <label htmlFor="bio"  >Bio</label>
        <input value={bio}  onChange={(e)=>setBio(e.target.value)} type="text"  placeholder="Employers are foundation of a Company."/>
       </div>

       <div data-aos="fade-right" className="single-input">
        <label htmlFor="address"> Company Address</label>
        <input type="text"  value={address} onChange={(e)=>setAddress(e.target.value)}placeholder="India,karnataka(state),Bangalore(city)"/>
       </div>

       <div data-aos="fade-right" className="f-l-inputs-container">
        <div data-aos="fade-left">
          <label htmlFor="setCompany_type">Company Type</label>
          <input type="text" value={company_type} onChange={(e)=>setCompany_type(e.target.value)} placeholder="Software company,car showroom etc"/>
        </div>
        <div data-aos="fade-left" >
          <label htmlFor="awards">Awards</label>
          <input type="text" value={awards} onChange={(e)=>setAwards(e.target.value)}  placeholder="Best business  award"/>
        </div>
       </div>
  
        <div>
          <div data-aos="fade-left"className="single-input">
            <label htmlFor="branch">Company Branches</label>
            <input value={branch} onChange={(e)=>setBranch(e.target.value)} type="text" placeholder="Bangalore branch, etc"/>
          </div>
       
        </div>
        <div className="single-input">
          <label htmlFor="past_workers">Past or Current Workers</label>
          <input type="text" value={past_workers} onChange={(e)=>setPast_workers(e.target.value)}  placeholder="200 Employees"/>
        </div>
            <div>
          <div data-aos="fade-left"className="single-input">
            <label htmlFor="branch">Company  Work Location</label>
            <input value={work_location} onChange={(e)=>setWork_location(e.target.value)} type="text" placeholder="Bangalore,etc"/>
          </div>
       
        </div>
 <h1 className="replay">{replay}</h1>
        <button  onClick={handleProfile}className="submit">Submit</button>

      </div>
    </div>
    <Footer/>
    </form>
  );
};

export default EmployerProfileUpdate;
