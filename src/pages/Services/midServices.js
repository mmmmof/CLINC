import SmallServices from "./smallComponent";
import image from "../../imges/Diagnostics.jpeg";
import treatment from "../../imges/Treatment.jpeg"
import sugry from "../../imges/Surgery.jpeg";
import Qualified from "../../imges/Qualified Doctors.jpeg";
import Vaccine from "../../imges/Vaccine.jpeg";
import Emergency from "../../imges/Emergency.png";

export default function MidServises(){
return(
    <>
    
    <div className="container">
        <div className="row">
        <div style={{display:"flex", justifyContent:"space-between",flexWrap:"wrap",  }}>
            <div className="col-md-4 col-sm-6">
            <SmallServices 
        title="Diagnostics"
        imag={image}
        paraghraf="Phasellus venenatis porta rhoncus. Integer et viverra felis."
        />
            
            </div>
            <div className="col-md-4 col-sm-6">
            <SmallServices 
        title="Treatment"
        imag={treatment}
        paraghraf="Phasellus venenatis porta rhoncus. Integer et viverra felis."
        />

            </div>
            <div className="col-md-4 col-sm-6">
            <SmallServices 
        title="Surgery"
        imag={sugry }
        paraghraf="Phasellus venenatis porta rhoncus. Integer et viverra felis."
        />

            </div>
            <div className="col-md-4 col-sm-6">
            <SmallServices 
        title="Emergency"
        imag={Emergency}
        paraghraf="Phasellus venenatis porta rhoncus. Integer et viverra felis."
        />

            </div>
            <div className="col-md-4 col-sm-6">
            <SmallServices 
        title="Vaccine"
        imag={Vaccine}
        paraghraf="Phasellus venenatis porta rhoncus. Integer et viverra felis."
        />

            </div>
            <div className="col-md-4 col-sm-6">
            <SmallServices 
        title="Qualified Doctors"
        imag={Qualified}
        paraghraf="Phasellus venenatis porta rhoncus. Integer et viverra felis."
        />

            </div>
        </div>
    
        </div>
    </div>
    
    </>
)

}