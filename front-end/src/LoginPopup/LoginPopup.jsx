import React, { useContext, useState } from 'react';
import './LoginPopup.css';
import { assets } from '../assets/assets';
import axios from 'axios';
import { StoreContext } from '../context/StoreContext';

const LoginPopup = ({ setShowLogin }) => {
  const { url,token,settoken } = useContext(StoreContext);  // Moved inside the component
  const [currstate, setcurrstate] = useState("Login");
  const [data, setdata] = useState({
    name: "",
    email: "",
    password: ""
  });

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = url;  // Use lowercase 'url'
    if (currstate === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }
    const response = await axios.post(newUrl, data);
    if (response.data.success) {
      settoken(response.data.token);
      localStorage.setItem("token",response.data.token);
      setShowLogin(false);
    }
    else
    {
      alert(response.data.message)
    }
  };


  const onchangehandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setdata(data => ({ ...data, [name]: value }));
  };


  return (
    <div className='Login-Popup'>
      <form onSubmit={onLogin} className="Login-Popup-container">
        <div className="Login-Popup-title">
          <h3 className='p1' id='header'>{currstate}</h3>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="Close" />
        </div>
        <div className="login-popup-input">
          {currstate === "Login" ? null : <input name='name' onChange={onchangehandler} value={data.name} placeholder='Your Name' />}
          <input name='email' onChange={onchangehandler} value={data.email} type="email" placeholder='Your Email' required />
          <input name='password' onChange={onchangehandler} value={data.password} type="password" placeholder='Password' required />
        </div>
        <button type='submit' className="login-button">{currstate === "Sign Up" ? "Create account" : "Login"}</button>
        <div className="login-popup-condition">
        </div>
        {currstate === "Login"
          ? <p>Create a New Account?<span className="toggle-state" onClick={() => setcurrstate("Sign Up")}> Click Here</span></p>
          : <p>Already Have an Account<span className="toggle-state" onClick={() => setcurrstate("Login")}> Login Here</span></p>
        }
      </form>
    </div>
  );
};

export default LoginPopup;
