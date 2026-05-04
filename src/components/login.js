import React from "react";

import  './login.css';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button'
import { useNavigate,} from "react-router-dom";
import { useState } from "react";

function Login(){
const login=useNavigate();
const [input,setInput]=useState({
   frist: '',
    email: '',
    password: '',
    confirmPassword: '',
});
const [errors, setErrors] = useState({
  password: '',
  confirmPassword: '',
});



const handleChange = (e) => {
  const { name, value } = e.target;
  setInput({
    ...input,
    [name]: value,
  });
};

const validateForm = () => {
  const newErrors = {};
  if (!input.password) {
    newErrors.password = 'Password is required';
  } else if (input.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters long';
  }
  

  
  if (input.password !== input.confirmPassword) {
    newErrors.confirmPassword = 'Passwords must match';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
const handleSubmit=(event)=>{
  event.preventDefault();
  if(validateForm()){
  login('/main',{state:{input}});
  setInput({
    frist: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  setErrors({});}
 
  
}


    return(
        <div className='main'>
         
         <div className='from'>
            <h2 style={{padding:"30px", color:"white"}}>KERALA  TOURISM</h2>
         <Form onSubmit={handleSubmit}>
         <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        
        <Col sm={10}>
          <Form.Control type="text"
          name="frist"
          value={input.frist}
          onChange={handleChange}
         

          placeholder="Frist name" />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
       
        <Col sm={10}>
          <Form.Control type="text" placeholder="Last name"name="lastname" value={input.lastname} onChange={handleChange} />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        
        <Col sm={10}>
          <Form.Control type="email" placeholder="Email" name="email" value={input.email} onChange={handleChange} />
        </Col>
      </Form.Group>
      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        
        <Col sm={10}>
          <Form.Control type="password" placeholder="password" name="password" value={input.password} onChange={handleChange} />
          {errors.password && <p className="error">{errors.password}</p>}
        </Col>
        
      </Form.Group>
      
      
      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        
        <Col sm={10}>
          
          <Form.Control type="Password" placeholder="confirmPassword" name="confirmPassword" value={input.confirmPassword} onChange={handleChange} />
          {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
        </Col>
        
      </Form.Group>
      
      <Button type="submit">Login</Button>
    </Form>
         </div>
        </div>

    )
}
export default Login;