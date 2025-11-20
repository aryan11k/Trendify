import React, { useContext, useRef, useState } from "react";
import "./Navbar.css";
import logo from "../assets/Frontend_Assets/logo.png";
import cart_icon from "../assets/Frontend_Assets/cart_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";
import dropDown from '../assets/Frontend_Assets/nav_dropdown.png'

const Navbar = () => {

  const [menu, setMenu] = useState("shop");
  const {getTotalCartItems} = useContext(ShopContext)
  const menuRef = useRef()

  const dropDown_toggle = (e) => {
      menuRef.current.classList.toggle('nav-menu-visible')
      e.target.classList.toggle('open')
  }

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>Trendify</p>
      </div>
      <img className="navDropDown" src={dropDown} onClick={dropDown_toggle} alt="" />
      <ul ref={menuRef} className="nav-menu">
        <li
          onClick={() => {
            setMenu("shop");
          }}
        >
          <Link
            style={{
              textDecoration: "none",
              color: menu === "shop" ? "#ff4141" : "#626262",
            }}
            to="/"
          >
            Shop{" "}
          </Link>
          {menu === "shop" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("men");
          }}
        >
          <Link
            style={{
              textDecoration: "none",
              color: menu === "men" ? "#ff4141" : "#626262",
            }}
            to="/mens"
          >
            Men{" "}
          </Link>
          {menu === "men" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("women");
          }}
        >
          <Link
            style={{
              textDecoration: "none",
              color: menu === "women" ? "#ff4141" : "#626262",
            }}
            to="/womens"
          >
            Women{" "}
          </Link>
          {menu === "women" ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu("kids");
          }}
        >
          <Link
            style={{
              textDecoration: "none",
              color: menu === "kids" ? "#ff4141" : "#626262",
            }}
            to="/kids"
          >
            Kids{" "}
          </Link>
          {menu === "kids" ? <hr /> : <></>}
        </li>
      </ul>
      <div className="nav-login-cart">
        {localStorage.getItem('auth-token')
        ?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}
        }>Logout</button>:<Link to="/login">
          <button>Login</button>
        </Link>}
        
        <Link to="/cart">
          <img src={cart_icon} alt="cart" />
        </Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
