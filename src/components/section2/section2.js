import React from "react";
import "./seaction2.css"
import mobile from "../../imges/mobile.f82d73222992d2101a09.png";
import woman from "../../imges/women.eb5c49c523f7d6240d33.png";
import chat from "../../imges/chat.png";
import seting from "../../imges/seteng.png";
import location from "../../imges/locatin.png";
import True from "../../imges/true.png";

export default function Action(){
return(
<div  style={{maxWidth:"100%"}}>
<div className="container">
    <div className="row">
<div className="col-md-4 col-sm-6">
<form >
    <h2 style={{width:"300px",color:"var(--btn-color)", textAlign:"center", position:"sticky",
        left:"10%"
    }}>Book Appointment</h2>
<select class="form-select form-control">
    <option>Selecty Department</option>
    <option>One</option>
    <option>Two</option>
    <option>Three</option>
    </select>
    <select class="form-select form-control">
    <option>Selecty Doctor</option>
    <option>One</option>
    <option>Two</option>
    <option>Three</option>
    </select>
    <input type="text" placeholder="your Name" class="form-control" />
    <input type="number" class="form-control" placeholder="Phone Numbers"></input>
    <input type="date" class="form-control"></input>
    <button type="submit" class="btn btn-secondary btn-lg">Appointment Now</button>

</form>
</div >
<div className="col-md-8 col-sm-6 " style={{display:"flex", maxWidth:"100%"}}>
<div  className="mobile" style={{display:"flex",}}><img src={ mobile} alt="" />
<img className="waman" src={woman} alt=""/>
<div className="anmation"> 
<img className="steing" alt="" src={seting}/> 
<img className="location" alt="" src={location}/> 
<img className="chat" alt="" src={chat}/> 
<img className="True" alt="" src={True}/> </div> 
</div>

</div>

    </div>
</div>

</div>
)


}