import React from "react";
import "./Footer.css";
import logo from "../assets/Frontend_Assets/logo_big.png";
import insta from "../assets/Frontend_Assets/instagram_icon.png";
import pinterest from "../assets/Frontend_Assets/pintester_icon.png";
import whatsapp from "../assets/Frontend_Assets/whatsapp_icon.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footerLogo">
        <img src={logo} alt="Logo" />
        <p>Trendify</p>
      </div>
      <ul className="footerLinks">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About Us</li>
        <li>Contact</li>
      </ul>
      <div className="footerSocialIcons">
        <div className="footerIconsContainer">
          <img src={insta} alt="Instagram" />
        </div>
        <div className="footerIconsContainer">
          <img src={pinterest} alt="Pinterest" />
        </div>
        <div className="footerIconsContainer">
          <img src={whatsapp} alt="WhatsApp" />
        </div>
      </div>
      <div className="footerCopyRight">
        <hr />
        <p>© 2025 Trendify. All rights reserved.</p>
        <p>Terms of Service | Privacy Policy</p>
      </div>
    </div>
  );
};

export default Footer;
