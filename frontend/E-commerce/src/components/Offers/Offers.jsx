import React from "react";
import exclusiveOffers from "../assets/Frontend_Assets/exclusive_image.png";
import "./Offers.css";
const Offers = () => {
  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Exclusive Offers</h1>
        <h1>Don't miss out!</h1>
        <p>Check out our latest offers and discounts on selected items.</p>
        <button className="offers-button">Shop Now</button>
      </div>
      <div className="offers-right">
        <img src={exclusiveOffers} alt="Exclusive Offers" />
      </div>
    </div>
  );
};

export default Offers;
