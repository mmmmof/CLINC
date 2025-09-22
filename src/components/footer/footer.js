//import _default from "react-bootstrap/esm/Accordion"
import "./footer.css";
import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faPhone } from '@fortawesome/free-solid-svg-icons';
import logoFooter from "../../imges/logo.png";
import facebook from "../../imges/facebook.png";
import instgram from"../../imges/instgram.png";
import twiter from"../../imges/twiter.png";
import linkedin from"../../imges/linkedin.png";


export default function Footer(){
return(
    <footer>
        <div className="container">
            <div className="row">
    <div  className="col-md-3 sm-6">
    <img className="logoFooter" src={logoFooter} alt=""/>
    <p>Lorem ipsum is dolor sit amet, csectetur adipiscing elit, 
        dolore smod tempor incididunt ut labore et. </p>
        <div className="contact">
        <div className=" font"> <FontAwesomeIcon icon={faPhone}/></div>
        <div className=" phone">
            <h6> Contact Us</h6>
            <h5>+01 123 456 7890 </h5>
        </div>
        </div>

    

    </div>
    <div  className="col-md-3  col-sm-6">
    <h2> Quick Links</h2>
    <ul>
        <li><a href="#zfgfv" >About Us</a></li>
        <li><a href="#zfgfv" >Services</a></li>
        <li><a href="#zfgfv" >Booking</a></li>
        <li><a href="#zfgfv" >Blogs</a></li>
        <li><a href="#zfgfv" >Out Team</a></li>
    </ul>
    </div>
    <div  className="col-md-3 sm-6">
    <h2> Our Service</h2>
    <ul>
        <li><a href="#zfgfv" >Dental Care</a></li>
        <li><a href="#zfgfv" >Services</a></li>
        <li><a href="#zfgfv" >Cardiac Clinic</a></li>
        <li><a href="#zfgfv" >Massege Therapy</a></li>
        <li><a href="#zfgfv" >Cardiology</a></li>
        <li><a href="#zfgfv" >Precise Diagnosis</a></li>
        <li><a href="#zfgfv" >Abmbulance Services</a></li>
    </ul>
    </div>
    <div  className="col-md-3 sm-6">
    <h2>Subcribe</h2>
    <form>
        <input   type="eimal" placeholder="Email Address"/>
        <button >Subcribe Now</button>
    </form>
    <div className="sochal">
    <img src={facebook} alt=""/>
    <img src={twiter} alt=""/>
    <img src={instgram} alt=""/>
    <img src={linkedin} alt=""/>
    
    </div>
    </div>
    </div>
    </div>
    <div className="container">
        <div className="row">
        <div className="sp"><span> Copyright © 2023 Design & Developed by ThemeTrades</span></div> 

        </div>
    </div>

    </footer>
)

}










