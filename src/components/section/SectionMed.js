import SmallSection from "./smallSection"
import smaliImage from "../../imges/min doctor.jpeg";
import LargImage from "../../imges/larg doctor.jpg"
import smallimage2 from "../../imges/michel.jpeg";
import secondimage from "../../imges/larg 2.jpg";
import smallimage3 from "../../imges/pater packer.jpeg"
import therdimage from "../../imges/larg 3.jpg"

export default function MedSection (){

    return( 
        <div className="container " ><div className="row " style={{position:"relative"}}>
            
            <div style={{display:"flex", justifyContent:"space-around", flexWrap:"wrap"}}>
        <div className="col-md-4 col-sm-6 "><SmallSection
            paragraf="Understand Health Before You Regret"
            minimag={smaliImage}
            bigimage={LargImage}
            /></div>
            <div  className="col-md-4 col-sm-6 "><SmallSection 
            paragraf="Health Will Be A Thing Of The Past And Here"
            minimag={smallimage2}
            bigimage={secondimage}
            /></div>
            <div  className="col-md-4 col-sm-6 " ><SmallSection 
            paragraf="Can you get a diflucan prescription online?"
            minimag={smallimage3}
            bigimage={therdimage}
            />
            </div>
        </div>
        
        
        </div></div>
        
    
    )
    }