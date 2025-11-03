import QuinStreet from "../components/images/Quinstreet.png";
import Meta from "../components/images/Meta.png";
import Mercery from "../components/images/Mercry.png";
import Kubikware from "../components/images/Kubikware.png";
import Hilton from "../components/images/Hilton.png";
import Natera from "../components/images/Natera.png";
import Claritev from "../components/images/Claritev.png";
import Monzo from "../components/images/Monzo.png";
import HappyRobot from "../components/images/HappyRobot.png";
import Bark from "../components/images/Bark.png";
import Homeward from "../components/images/Homeward.png";
import Genpact from "../components/images/Genpact.png";
import Smartsheet from "../components/images/Smartsheet.png";
import TechMagic from "../components/images/TechMagic.png";
import Twilio from "../components/images/Twilio.png";
import Vonage from "../components/images/Vonage.png";
import Feedzai from "../components/images/Feedzai.png";
import V7 from "../components/images/V7.png";
import Deel from "../components/images/Deel.png";
import Sierra from "../components/images/Sierra.png";
import Cint from "../components/images/Cint.png";
import "../components/partnerApiEmployer.css"
import Footer from "../components/Footer";
const PartnerAPIEmployers = () => {
  const obj = [{
    image: Meta,name:"Meta"},{
    image: QuinStreet,name:"QuinStreet"
    },{
    image: Mercery,name:"Mercery"},{
    image: Hilton,name:"Hilton"},{
    image: Natera,name:'Natera'},{
    image: Kubikware,name:"Kubikware"},{
    image: Claritev,name:"Claritev"},{
    image: Monzo,name:"Monzo"},{
    image: HappyRobot,name:"HappuRobot"},{
    image: Bark,name:"Bark"},{
    image: Homeward,name:"Homeward"},{
    image: Genpact,name:"Genpact"},{
    image: Smartsheet,name:"Smartsheet"},{
    image: TechMagic,name:"TechMagic"},{
    image: Twilio,name:"Twilio"},{
    image: Vonage,name:"Vonage"},{
    image: Feedzai,name:"Feedzai"},{
    image: V7,name:"V7"},{
    image: Deel,name:"Deel"},{
    image: Sierra,name:"Sierra"},{
    image: Cint,name:"Cint"
  }];

  
  return (
    <div>
     <div className="partner-api-employer-container">
      <h1 >Partner API Jobicy</h1>
      <p>Jobicy enables companies of all sizes to access and hire skilled remote talent from anywhere in the world. 

 Employers use Jobicy to post remote job listings, manage candidates, and reach a diverse global pool of applicants. 
Jobicy

 With its platform, businesses can craft job advertisements, include company branding (like logos), specify location flexibility, and filter applicants based on skills and experience. 

 Jobicy also cross-posts job listings across partner job boards and offers employer dashboards to handle applications efficiently. 

 For employers, posting remote roles on Jobicy can be a paid service with options to highlight or promote jobs to improve visibility. 

 By using Jobicy, employers build remote teams without geographical limits, streamline recruitment, and tap into motivated candidates seeking flexible work. 
Jobicy
+1
 Jobicy’s mission emphasizes transparency and accessibility, making the hiring process more effective and fair for both employers and job seekers. 
</p>
     </div>
     <div className="p-employer-container">
    <h1> Employers</h1>
    <div  className='p-employer-card'>
    {obj.map((item,index)=>(
      <div key={item.name} className="employer-data-container">
      <img  key={index} src={item.image} alt={item.name} />
       <h2 key={item.name}>{item.name}</h2>
     </div>
    ))}
      
    </div>
     </div>
  <Footer/>
    </div>
  );
};

export default PartnerAPIEmployers;
