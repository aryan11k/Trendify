import React from "react";
import "./CSS/Loginsignup.css";
import { useState } from "react";
const LoginSignup = () => {

  const [state,setState] = useState('Login')
  const [formData,setFormData] = useState({
    username:"",
    password:"",
    email:""
  })

  const changeHandler = (e)=> {
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const login = async () =>{
    console.log('ex1',formData);
    let resData;
    await fetch('http://localhost:4000/login',{
      method:'POST',
      headers:{
        Accept:'application/form-data',
        'Content-Type':'application/json',
      },
      body:JSON.stringify(formData),
    }).then((response)=>response.json()).then((data)=>resData=data)
    
    if(resData.success){
      localStorage.setItem('auth-token',resData.token);
      window.location.replace("/")
    }
    else{
      alert(resData.errors)
    }
  }
  const signup = async () =>{
    console.log('ex2',formData);
    let resData;
    await fetch('http://localhost:4000/signup',{
      method:'POST',
      headers:{
        Accept:'application/form-data',
        'Content-Type':'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response)=>response.json()).then((data)=>resData=data)
    
    if(resData.success){
      localStorage.setItem('auth-token',resData.token);
      window.location.replace("/")
    }
    else{
      alert(resData.errors)
    }
  }

  return (
    <div className="login-signup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state==="Sign Up"?<input name="username" value={formData.username} onChange={changeHandler} type="text" placeholder="Name" />:<></>}
          <input name="email" value={formData.email} onChange={changeHandler} type="text" placeholder="Email" />
          <input name="password" value={formData.password} onChange={changeHandler} type="password" placeholder="Password" />
        </div>
        <button onClick={()=>{state==="Login"?login():signup()}}>Continue</button>
        {state==="Sign Up"?<p className="loginsignup-login">
          Already have an account? <span onClick={()=>{setState("Login")}}>Log in</span>
        </p>:<p className="loginsignup-login">
          Create an account? <span onClick={()=>{setState("Sign Up")}}>Click here</span>
        </p>}
        
        
        <div className="loginsignup_agree">
          <input type="checkbox" name="" id="" />
          <label htmlFor="">I agree to the terms and conditions</label>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
