import React, { useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../assets/Frontend_Assets/star_icon.png";
import star_dull_icon from "../assets/Frontend_Assets/star_dull_icon.png";
import { ShopContext } from "../../context/ShopContext";

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);
  return (
    <div className="productDisplay">
      <div className="productDisplay-left">
        <div className="productDisplay-image-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productDIsplay-image">
          <img className="productDisplay-main-img" src={product.image} alt="" />
        </div>
      </div>
      <div className="productDisplay-right">
        <h1>{product.name}</h1>
        <div className="productDisplay-right-star">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(122)</p>
        </div>
        <div className="productDisplay-right_prices">
          <div className="oldPrice">Rs.{product.old_price}</div>
          <div className="newPrice">Rs.{product.new_price}</div>
        </div>
        <div className="productDescription">Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio ea repudiandae unde aperiam ducimus fugit nisi culpa rem. Voluptatibus consectetur illo minus, nihil impedit voluptatem error. Eligendi, error. Eos, voluptas sed recusandae, eaque velit dolore expedita quidem fuga quis quibusdam </div>
        <div className="productSize">
          <h1>Select Size</h1>
          <div className="productSizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button
          className="addToCart"
          onClick={() => {
            addToCart(product.id);
          }}
        >
          ADD TO CART
        </button>
        <p className="productCategory">
          <span>Category:</span> Women, T-Shirt, Crop Top{" "}
        </p>
        <p className="productCategory">
          <span>Tags:</span> Mordern, Latest{" "}
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;
