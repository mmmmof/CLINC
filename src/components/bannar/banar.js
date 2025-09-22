import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./banar.css"
import React from "react"
import { faHome } from "@fortawesome/free-solid-svg-icons"
import {Link, link} from "react-router-dom";
export default function Banar( {name, path}){
    return(
        <>
        <div className="container">
            <div className="row" >
                <div className=" col-md-12 colsm-12 novl">
            <h2> {name }</h2>
            
            <li>  <Link  className="mov" to="/home" > <FontAwesomeIcon icon={faHome} /> {path}</Link>
            / {name}
            </li>
            
            </div>
            </div>
        </div>
        
        
        
        </>
    )
    
    }
