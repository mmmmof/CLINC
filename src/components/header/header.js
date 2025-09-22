
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCoffee, faSquare } from '@fortawesome/free-solid-svg-icons'
import homeImge from"../../imges/doctor.7c2bc96d67d3eba1d64a.png";
import pluse from "../../imges/blus.png";
import "./header.css"
export default function Header () {return(
<header>
<div className="container">
    <div className=" row">
    <div className="col-md-8 col-lg-8">
        <div className='noon'> 
        
        <h5>We Provide All Health Care Solution</h5>
        <h2>Protect Your Health And Take Care To Of Your Health</h2>
        <button  ><a  href='/blogs'>Read More</a></button>
        <img className='blus' src={pluse} alt=''/>
        </div> 
        </div>

        <div className="col-mg-4 col-lg-4">
        <div className='header-box'>
        
            <img src={homeImge} alt="" />
        <FontAwesomeIcon icon={faSquare}/>

        </div>
    
        </div>

    </div>

</div>

</header>
)}