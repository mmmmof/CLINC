import SmallSection from "./smallSection"
import smallImage from "../../imges/min doctor.jpeg";
import LargImage from "../../imges/denanest.jpg";
import secondimage from"../../imges/danger1.jpg";
import therdimage from "../../imges/danger2.jpg";
import smallimage2 from "../../imges/pater packer.jpeg";
import smallimage3 from "../../imges/john deo.jpeg";
import "./smallSection.css"

export default function Mection (){

return( 
    <div className="container " ><div className="row " style={{position:"relative"}}>
        <div className="last" style={{margin:"15px 0px", position:"sticky",
            left:"35%", width:"300px",  }}><h6 style={{color:"var(--orang-color)", textAlign:"center"
            }}>Latest News </h6>
        <h3 style={{background:"var(--btn-color)", color:"white", textAlign:"center"}}> Our Latest News</h3></div>
        <div style={{display:"flex", justifyContent:"space-around", flexWrap:"wrap"}}>
    <div className="col-md-4 col-sm-6 "><SmallSection
        paragraf="Dental Care for Women is very important"
        minimag={smallImage}
        bigimage={LargImage}
        /></div>
        <div  className="col-md-4 col-sm-6 "><SmallSection 
        paragraf="In this hospital there are special surgeon"
        minimag={smallimage2}
        bigimage={secondimage}
        /></div>
        <div  className="col-md-4 col-sm-6 " ><SmallSection 
        paragraf="Why Is Skin Surgeon Considered Underrated"
        minimag={smallimage3}
        bigimage={therdimage}
        />
        </div>
    </div>
    
    
    </div></div>
    

)
}