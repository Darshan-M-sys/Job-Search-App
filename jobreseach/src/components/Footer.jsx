import React from 'react'
 import "./footer.css"
 import { MdEmail } from "react-icons/md";
 import { FaPhoneAlt ,FaInstagram , FaFacebook, FaWhatsapp, FaGithub,FaLinkedin} from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
      <div className="footer-sub-c">
  <h1>Pages Find</h1>
   <a href="/job/post"><p>Post Job</p></a>
     <p>About</p>
 <a href="/">   <p> Home </p></a>
   <a href="/profile">  <p>Profile</p></a>
  <p>Applications</p>
  <a href="/job/show"><p>Posted jobs</p></a>
   <a href="help-center"> <p>Help Center</p></a> 
      </div>
      <div className="footer-sub-c">
        <h1>Contact</h1>
      <a href="mailto:darshandarshan94356@gmail.com">  <p><MdEmail />darshandarshan94356@gmail.com</p></a>
      <a href="tel:7204221936">  <p><FaPhoneAlt /> 91+7204221936</p></a>
     
      </div>
      <div className="footer-sub-c">
<h1>Social Media</h1>
<a href="https://www.instagram.com/darshan_gowda_developer?igsh=YzljYTk1ODg3Zg=="><p><FaInstagram /> Instagram</p></a>
<a href="https://www.facebook.com/share/14txmWrMFW/"><p><FaFacebook /> Facebook</p></a>
<a href="tel:7204221936"><p><FaWhatsapp /> Whatsapp</p></a>
<a href="https://www.linkedin.com/in/darshan-m-gowda-123456-dsdhnsjjd/"><p><FaLinkedin/> LinkedIn</p></a>
<a href="https://github.com/Darshan-M-sys"><p><FaGithub /> Github</p></a>
      </div>
      </div>
<div>
  <p>&copy; {new Date().getFullYear()} JobScope All rights reserved.</p>
</div>
    </footer>
  )
}

export default Footer
