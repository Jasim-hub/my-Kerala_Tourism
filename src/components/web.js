import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLocationDot, faPlane, faRoute, faX,  } from '@fortawesome/free-solid-svg-icons';
import { faBed,faBookOpen } from '@fortawesome/free-solid-svg-icons';
import './wep.css';
import Card from 'react-bootstrap/Card';
import image1 from './imge/cultural.jpg';
import image2 from './imge/alleppey.jpg';
import image3 from './imge/hill_station.jpg';
import image4 from './imge/thiruvananthapuram.jpg';
import image5 from './imge/kannur.jpg';
import image6 from './imge/vallamkalli.jpg';
import { faMessage } from '@fortawesome/free-regular-svg-icons/faMessage';
import { faFacebook, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useLocation,useNavigate } from 'react-router-dom';






function Webpage(){
  const login=useNavigate();
  const kerala=useNavigate();
  const allapye=useNavigate();
  const location=useLocation();
  const {state}=location
  
const handleSubmit=(event)=>{
    event.preventDefault();
    login('/')
  
}
const handleKerala=(event)=>{
  event.preventDefault();
  kerala('/ker')
}
const handleAllapye=(event)=>{
  event.preventDefault();
  allapye('/all')
}
const handleHill=(event)=>{
  event.preventDefault();
  allapye('/hill')
}

    return(
        <div className='web'>
          
<Navbar className='nav'>
        <Container>
          <Navbar.Brand href="/main" >keralatourism</Navbar.Brand>
          <FontAwesomeIcon icon={faLocationDot} style={{fontSize:"30px",color:"white"}} />
         
          <Nav className="ms-auto">
            <Nav.Link href="#home">HOME</Nav.Link>
            <Nav.Link href="#features">WHERE TO STAY</Nav.Link>
            <Nav.Link href="#pricing">WHERE TO GO</Nav.Link>
            <Nav.Link href="#pricing">PLAN YOUR TRIP</Nav.Link>
            <Button variant="secondary"id='login-btn'onClick={handleSubmit}>LOGIN</Button>
          </Nav>
        </Container>
      </Navbar>
      
      <div className='body'>
        <div class="scroll-text"><h3 className='hello'>Hi {state.input.frist}, Welcome to our Digital Kerala Tourism platform! 🌴 Feel free to explore the beauty of Kerala at your own pace and enjoy the experience. Thank you for visiting!</h3></div>

        <table >
          <tr>
             <td> <Button variant="outline-light" onClick={handleKerala}>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={image1} />
      <Card.Body>
        <Card.Title>Kerala Cultural</Card.Title>
        <Card.Text style={{padding:"20px"}}>
        The culture of Kerala evolved through the Sanskritization of Dravidian ethos,
         revivalism of religious movements and reform movements against caste discrimination.
        </Card.Text>
        
      </Card.Body>
    </Card></Button></td>
    
    <td><Button variant="outline-light" onClick={handleAllapye}>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={image2} />
      <Card.Body>
        <Card.Title>Alappuzha</Card.Title>
        <Card.Text style={{padding:"10px"}}>
        Most popular for its incredible backwaters,
         the city of Alleppey in Kerala is also a place to experience beaches, 
         temples and traditional boat races.
        </Card.Text>
        
      </Card.Body>
    </Card></Button></td>
   
    <td><Button variant="outline-light" onClick={handleHill}>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={image3} />
      <Card.Body>
        <Card.Title>Kerala Hill station</Card.Title>
        <Card.Text style={{padding:"20px"}}>
        Munnar is the most famous hill station in Kerala. Apart from Munnar, 
        the top 5 hill stations in Kerala are Wayanad, Vagamon, 
        Idukki, Ponmudi, and Thekkady.
        </Card.Text>
        
      </Card.Body>
    </Card></Button></td>

    
    </tr>
    <tr><td>
    <Button variant="outline-light">
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={image4} />
      <Card.Body>
        <Card.Title>Thiruvananthapuram</Card.Title>
        <Card.Text style={{padding:"20px"}}>
        Thiruvananthapuram (or Trivandrum) is the capital of the southern Indian state of Kerala.
        </Card.Text>
        
      </Card.Body>
    </Card></Button></td>
    
    <td> <Button variant="outline-light">
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={image5} />
      <Card.Body>
        <Card.Title>Kannur</Card.Title>
        <Card.Text style={{padding:"20px"}}>
        Kannur is a coastal city in the south Indian state of Kerala.
        It was once an ancient trading port.
        </Card.Text>
        
      </Card.Body>
    </Card></Button></td>
   
    <td><Button variant="outline-light">
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={image6} />
      <Card.Body>
        <Card.Title>Nehru Trophy Boat Race</Card.Title>
        <Card.Text style={{padding:"27px"}}>
        The Nehru Trophy Boat Race is an annual vallam kali held in the Punnamada Lake near Alappuzha,
         Kerala, India.
        </Card.Text>
        
      </Card.Body>
    </Card></Button></td>

    </tr>
    </table>

     
        <h3>Plan Your trip</h3>

        <FontAwesomeIcon icon={faBed} style={{padding:"50px", fontSize:"30px", color:"blue"}} />
        <FontAwesomeIcon icon={faBookOpen} style={{padding:"50px",fontSize:"30px",color:"blue"}} />
        <FontAwesomeIcon icon={faPlane} style={{padding:"50px",fontSize:"30px",color:"blue"}} />
        <FontAwesomeIcon icon={faRoute} style={{padding:"50px",fontSize:"30px",color:"blue"}} />
        <FontAwesomeIcon icon={faMessage} style={{padding:"50px",fontSize:"30px",color:"blue"}} />
       
        <FontAwesomeIcon icon={faEnvelope}style={{padding:"50px",fontSize:"30px",color:"blue"}} />

        <form className='form'>
          <label>Search for Accommodation :</label>
          <input type='text'placeholder='Enter Keyword'/>
          <Button variant="success"  >SEARCH</Button>
        </form>
        </div>

<div className='footer'>
  <table>
    <tr>
      <th>Explore</th>
      <th>Travel Hub</th>
      <th>Nature</th>
      <th>place</th>
      <th>Specialities</th>
      <th>Videos/Photos</th>

    </tr>
    <tr>
      <td>Classification Schemes</td>
      <td>Kerala at a Glance</td>
      <td>Hill</td>
      <td>munnar</td>
      <td>Ayurveda</td>
      <td>Videos</td>
    </tr>
    <tr>
      <td>Governmental Affairs</td>
      <td>Travel Care</td>
      <td>backwaters</td>
      <td>Wayanad</td>
      <td>Monsoon</td>
      <td>Photos</td>
    </tr>
    <tr>
      <td>Media Room</td>
      <td>where to stay</td>
      <td>beaches</td>
      <td>kovalam</td>
      <td>Houseboat</td>
      <td>360 Videos</td>

    </tr>
  </table>
<p>Good luck for your journey</p>
<FontAwesomeIcon icon={faInstagram} style={{padding:"50px", fontSize:"30px", color:"white"}} />
        <FontAwesomeIcon icon={faFacebook} style={{padding:"50px",fontSize:"30px",color:"white"}} />
        <FontAwesomeIcon icon={faWhatsapp} style={{padding:"50px",fontSize:"30px",color:"white"}} />
        <FontAwesomeIcon icon={faEnvelope} style={{padding:"50px",fontSize:"30px",color:"white"}} />
        <FontAwesomeIcon icon={faX} style={{padding:"50px",fontSize:"30px",color:"white"}} />
       <br></br>
<Button variant="success" onClick={handleSubmit}>logout</Button>
</div>
     
        </div>
    )

}
export default Webpage;