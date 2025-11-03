import React, { useRef, useState, useEffect } from "react";
import "./profile.css";
import company from "../components/images/comLogo.png";
import { FaArrowLeft } from "react-icons/fa6";
import { MdCloudUpload } from "react-icons/md";
import profile_img from "../components/images/profile.png";
import axios from "axios";
import { Link } from "react-router-dom";
 import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
const SeekerProfileUpdate = () => {
  const navigate=useNavigate()
  const [replay, setReplay] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  const imageRef = useRef(null);

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [skills, setSkills] = useState("");
  const [postal, setPostal] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [companyInterested, setCompanyInterested] = useState("");
  const [education, setEducation] = useState("");

  // Preview image logic
  useEffect(() => {
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
    return () => URL.revokeObjectURL(imageUrl);
  }, [file]);

  // Open file dialog
  const handleClick = () => {
    imageRef.current.click();
  };

 
  useEffect(() => {
    axios
      .get("http://localhost:5000/user/seekerProfile", { withCredentials: true })
      .then((res) => {
        console.log("Profile data:", res.data);

        // handle both {data: {...}} or direct {...}
        const data = res.data.data || res.data;

        setFirstname(data.firstname || "");
        setLastname(data.lastname || "");
        setEmail(data.email || "");
        setBio(data.bio || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
        setSkills(data.skills || "");
        setPostal(data.postalcode || "");
        setJobRole(data.jobrole || "");
        setCompanyInterested(data.companyinterested || "");
        setEducation(data.education || "");
        setPreview(data.image_url || ""); // show old image if exists
      })
      .catch((err) => console.log("Error loading profile:", err));
  }, []);

  // ✅ Update profile handler
  const handleProfileUpdate = (e) => {
    e.preventDefault();

    if (
      firstname === "" ||
      email === "" ||
      skills === "" ||
      address === "" ||
      phone === "" ||
      education === ""
    ) {
      return alert("Please fill all important fields");
    }

    const formData = new FormData();
    if (file) formData.append("file", file);
    formData.append("firstname", firstname);
    formData.append("lastname", lastname);
    formData.append("bio", bio);
    formData.append("companyinterested", companyInterested);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("jobrole", jobRole);
    formData.append("education", education);
    formData.append("skills", skills);
    formData.append("postalcode", postal);
    formData.append("address", address);

    setReplay("Please wait, updating profile...");

    axios
      .put("http://localhost:5000/user/seekerProfile/update", formData, {
        withCredentials: true,
      })
      .then((res) => {setReplay(res.data.msg)
        if(res.data.msg==="Profile updated successfully"){
          setTimeout(()=>{
  navigate("/profile/show")
          },2000)
        
        }
      })
      .catch((err) => {
        console.error(err);
        setReplay("Error updating profile");
      });
  };

  return (
    <form onSubmit={handleProfileUpdate}>
      <div className="seeker-profile-container">
        <Link to="/">
          <div className="back-btn">
            <FaArrowLeft className="back-btn-icon" />
          </div>
        </Link>

        <div className="profile-header">
          <img src={company} alt="company logo" />
          <h1>
            WELCOME TO <span className="span">JOBSCOPE</span>
          </h1>
        </div>

        <div className="create-profile-title">Update Profile</div>

        <div className="seeker-profile-inputs-container">
          <div className="profile-image">
            <label>Upload your Profile Image</label>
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
            </div>
          </div>

          <div className="f-l-inputs-container">
            <div>
              <label>First Name</label>
              <input
                type="text"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                placeholder="John"
              />
            </div>
            <div>
              <label>Last Name</label>
              <input
                type="text"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                placeholder="Dee"
              />
            </div>
          </div>

          <div className="single-input">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="johndee@gmail.com"
            />
          </div>

          <div className="single-input">
            <label>Bio</label>
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Passionate about turning ideas into functional web apps."
            />
          </div>

          <div className="single-input">
            <label>Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Karnataka, Bangalore"
            />
          </div>

          <div className="f-l-inputs-container">
            <div>
              <label>Phone No</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={10}
                placeholder="91+66-232-312-23"
              />
            </div>
            <div>
              <label>Postal Code</label>
              <input
                type="text"
                value={postal}
                onChange={(e) => setPostal(e.target.value)}
                maxLength={10}
                placeholder="563114"
              />
            </div>
          </div>

          <div className="single-input">
            <label>Education Details</label>
            <input
              type="text"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              placeholder="UG BCA - PG MCA"
            />
          </div>

          <div className="single-input">
            <label>Job Role</label>
            <input
              type="text"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              placeholder="Software Engineer"
            />
          </div>

          <div className="single-input">
            <label>Company Interested</label>
            <input
              type="text"
              value={companyInterested}
              onChange={(e) => setCompanyInterested(e.target.value)}
              placeholder="Microsoft, Google, TCS"
            />
          </div>

          <div className="single-input">
            <label>Skills</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="HTML, CSS, JS, Node.js, MongoDB"
            />
          </div>

          <h1 className="replay">{replay}</h1>
          <button type="submit" className="submit">
            Update
          </button>
        </div>
      </div>
      <Footer/>
    </form>
  );
};

export default SeekerProfileUpdate;
