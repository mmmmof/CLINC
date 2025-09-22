import Mection from "../../components/section/section"
import "./smallComponent.css"

export default function SmallServices({ title, imag, paraghraf}){
return(
    <>
    
    <div className="main" >
        <div className="line"><img src={imag} alt="" /></div> 
        <h2> {title}</h2>
        <p>{paraghraf}</p>
        <button><a href="/blogs">Read More</a></button>
    </div>
    
    </>
)

}