import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../context/ShopContext";
import removeIcon from "../assets/Frontend_Assets/cart_cross_icon.png";

// console.log(getTotalCartAmount());


const CartItems = () => {
  const { getTotalCartAmount,all_products, cartItem, removeFromCart } = useContext(ShopContext);

  // console.log(getTotalCartAmount());
  
  
  return (
    <div className="cartItems">
      <div className="main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_products.map((e) => {
        if (cartItem[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="cartItemsFormat main">
                <img src={e.image} alt="" className="productIcon" />
                <p>{e.name}</p>
                <p>Rs.{e.new_price}</p>
                <button className="Quantity">{cartItem[e.id]}</button>
                <p>Rs.{e.new_price*cartItem[e.id]}</p>
                <img
                  src={removeIcon}
                  onClick={() => {
                    removeFromCart(e.id);
                  }}
                  className="removeIcon"
                  alt=""
                />
              </div>
              <hr />
            </div>
          );
        }
        return null
      })}
      <div className="cartItemsDown">
        <div className="cartItemsTotal">
            <h1>Cart Totals</h1>
            <div>
                <div className="totalItems">
                    <p>SubTotal</p>
                    <p>Rs.{getTotalCartAmount()}</p>
                </div>
                <hr />
                <div className="totalItems">
                    <p>Shipping Fees</p>
                    <p>Free</p>

                </div>
                <hr />
                <div className="totalItems">
                    <h3>Total</h3>
                    <h3>Rs.{getTotalCartAmount()}</h3>
                </div>
            </div>
            <button>PROCEED TO CHECKOUT</button>
        </div>
        <div className="promocode">
            <p>If you have a promo code, Enter it here</p>
            <div className="promoBox">
                <input type="text" placeholder="promo code" />
                <button>Submit</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
