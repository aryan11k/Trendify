import React, { useContext } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../context/ShopContext";
import dropdown from "../components/assets/Frontend_Assets/dropdown_icon.png";
import Item from "../components/Item/Item";

const ShopCategory = (props) => {
  const { all_products } = useContext(ShopContext);
  return (
    <div className="shop-category">
      <img className="shop-category-banner" src={props.banner} alt="" />
      <div className="shopCategory-indexSort">
        <p>
          <span>Showing 1-12</span> <span>of {all_products.length}</span>
        </p>
        <div className="shopCategory-sort">
          Sort by <img src={dropdown} alt="" />
        </div>
      </div>
      <div className="shopCategory-products">
        {all_products.map((product, i) => {
          if (product.category == props.category) {
            return (
              <Item
                key={i}
                id={product.id}
                image={product.image}
                name={product.name}
                new_price={product.new_price}
                old_price={product.old_price}
              />
            );
          } else {
            return null;
          }
        })}
      </div>
      <div className="shopCategory-loadmore">Explore More</div>
    </div>
  );
};

export default ShopCategory;
