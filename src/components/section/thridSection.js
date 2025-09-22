import SmallSection from "./smallSection"
import smaliImage from "../../imges/john deo.jpeg";
import LargImage from "../../imges/551.jpg"
import smallimage2 from "../../imges/min doctor.jpeg";
import secondimage from "../../imges/552.jpg";
import smallimage3 from "../../imges/pater packer.jpeg"
import therdimage from "../../imges/553.jpg"

export default function ThirdSection (){

    return( 
        <div className="container " ><div className="row " style={{position:"relative"}}>
            
            <div style={{display:"flex", justifyContent:"space-around", flexWrap:"wrap"}}>
        <div className="col-md-4 col-sm-6 "><SmallSection
            paragraf="Ten Gigantic Influences Of Health"
            minimag={smaliImage}
            bigimage={LargImage}
            /></div>
            <div  className="col-md-4 col-sm-6 "><SmallSection 
            paragraf="Why Is Skin Surgeon Considered Underrated"
            minimag={smallimage2}
            bigimage={secondimage}
            /></div>
            <div  className="col-md-4 col-sm-6 " ><SmallSection 
            paragraf="Everyone need to go Dentist regularly"
            minimag={smallimage3}
            bigimage={therdimage}
            />
            </div>
        </div>
        
        
        </div></div>
        
    
    )
    }