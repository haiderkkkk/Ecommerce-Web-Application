import React from 'react'

import './CSS/LoginSignUp.css'
import { useState } from 'react'


const LoginSignUp = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
   });

   const chaneHandler = (e) =>{
    setFormData({...formData, [e.target.name]: e.target.value });
   }

   const login = async () =>{
    console.log("login",formData );
  let responsedata;

  await fetch('http://localhost:4000/login', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })
    .then((res) => res.json())
    .then((data) => responsedata = data);

  if (responsedata.success) {
    localStorage.setItem('auth-token', responsedata.token);
    window.location.replace('/');
  } else {
    alert(responsedata.error || "Login failed. Please check your credentials.");
  }
   }

    const signup = async () =>{
    console.log("signup",formData );
    let responsedata;
    await fetch('http://localhost:4000/signup', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    }).then((res) => res.json()).then((data) => responsedata = data);
    if (responsedata.success) {
      localStorage.setItem('auth-token',responsedata.token);
      window.location.replace('/');
    }
    else {
      alert(responsedata.error);

    }
    }
  return (
    <div className='login-signup'>

      <div className='loginSignup-container'>

       <h1>{state}</h1>

       <div className="loginsignup-fields">
        {state === "SignUp" ? <input name="name" value={formData.name} onChange={chaneHandler} type="text" placeholder='Name' />:<></>}
        
        <input name="email" value={formData.email} onChange={chaneHandler} type="email" placeholder='Email' />
        <input name="password" value={formData.password} onChange={chaneHandler} type="password" placeholder='Password' />
      
       </div>
      <button onClick={()=>{state==="Login"?login():signup()}} >Continue</button>
        

        {state === "SignUp" ?  <p className="loginsignup-login">
          Already have an account? <span onClick={()=>{setState("Login")}}>Login</span>
        </p>:<p className="loginsignup-login">
          Create an account <span onClick={()=>{setState("SignUp")}}>Click Here</span>
        </p>}
       

         
        <div className="loginsignup-Agree">
          <input type="checkbox"  name = '' id = '' />
          <p>I agree to the <span>Terms of Service</span> and <span>Privacy Policy</span> </p>
        </div>
       </div>

      </div>

    
  )
}

export default LoginSignUp
