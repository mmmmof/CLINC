import Banar from "../../components/bannar/banar";
import React from "react";
import BasicExample from "../../components/nav/navbar";
import Footer from "../../components/footer/footer";
import "./contact.css"
import BackGround from "../../imges/back ground.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faContactBook, faLocation, faPhone } from "@fortawesome/free-solid-svg-icons";
import twater from "../../imges/twiter.png";
import instgram from "../../imges/instgram.png";
import linkedIn from "../../imges/linkedin.png"; 
export default function Contact(){
return(
<>
<BasicExample />
<Banar name="Contact Us" path="Home"/>
<div className="container">
    <div className="row">
    <div className="col-md-6 col-sm-6">
        <form>
        <input type="text" className="format"  placeholder="Name" />
        <input type="email" className="format" placeholder="Email" />
        <input type="number" className="format" placeholder="Nomber" />
        <select>
            <option>Selecty Debartment</option>
            <option>one</option>
            <option>two</option>
            <option>three</option>
        </select>
        <textArea type="textArea" className="format"  placeholder="type masseage"></textArea>
        <button type="submit" style={{borderRadius:"8px" ,margin:'0px 10px', textAlign:"center", color:'white', background:"var(--orang-color)", width:"50%"}} title="submint">
            submint
        </button>
        </form>
    </div>
    <div  className="col-md-6 col-sm-6 bin" style={{backgroundImage:"BackGround"}}>
    <div className="side" >
    <h2>Contact Us For Any Informations</h2>
    <div style={{margin:'20px 0px', color:"white"}}><h4><FontAwesomeIcon icon={faLocation}/> Location </h4>
    <hr/>
    <h6>Contact Us For Any Informations
Location
2005 Stokes Isle Apt. 896, Venaville 10010, USA</h6>
</div> 
<div style={{margin:'20px 0px', color:"white"}}><h4><FontAwesomeIcon icon={faPhone}/> Email & Phone </h4>
    <hr/>
    <h6>
info@yourdomain.com
(+68) 120034509</h6>
</div> 
<div style={{margin:'20px 0px', color:"white"}}><h4><FontAwesomeIcon icon={faBook}/> Follow Us </h4>
    <hr/>
    <img style={{margin:'0px 10px'}} src={twater} alt=""/>
    <img style={{margin:'0px 10px'}} src={linkedIn} alt=""/>
    <img style={{margin:'0px 10px'}} src={instgram} alt=""/>

</div> 

    </div>
    </div>
    </div>
</div>
<Footer />
</>
)

}