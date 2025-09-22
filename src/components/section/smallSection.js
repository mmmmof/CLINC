import React from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {   faLongArrowAltRight, faStickyNote } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";


function SmallSection({paragraf , minimag, bigimage}) {
return (
    <Card  style={{ width: '18rem' }}>
    <Card.Img variant="top" src={bigimage} />
    <Card.Body>
        <div style={{display:"flex", justifyContent:"space-between"}}>
            <div className="himage"><img src={ minimag} alt="" className="minimg"/>
            <h6> Kalina</h6>
            </div >
            <div className="hfont"><FontAwesomeIcon icon={faStickyNote}/>
            <h6>  18 July 202</h6>
            </div>
        </div>
        <Card.Text className="paraghraf">
            {paragraf}
        </Card.Text>
        <Button  variant="primary"> <Link style={{display:"flex", justifyContent:"space-around"}} to="/blogs" >Read More  <span> <FontAwesomeIcon icon={faLongArrowAltRight} /> </span></Link>  </Button>
    </Card.Body>
    </Card>
);
}

export default SmallSection;