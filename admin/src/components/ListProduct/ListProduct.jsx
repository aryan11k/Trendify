import React from "react";
import "./ListProduct.css";
import { useState } from "react";
import { useEffect } from "react";
import crossIcon from '../../assets/Admin_Assets/cross_icon.png'

const ListProduct = () => {
  const [allProducts, setAllProducts] = useState([]);

  const fetchInfo = async () => {
    await fetch("http://localhost:4000/allproducts")
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);
      });
  };

  useEffect(()=>{
    fetchInfo()
  },[])

  const removeProduct = async (id) =>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type':'application/json',
      },
      body:JSON.stringify({id:id})
    })
    await fetchInfo()
  }

  return (
    <div className="Listproduct">
      <h1>All Products List</h1>
      <div className="listProductFormatMain">
        <p>Products</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>
      <div className="listProductAllProducts">
        <hr />
        {allProducts.map((product,index)=>{
            return <><div key={index} className="listProductFormatMain listProductFormat">
              <img src={product.image} alt="" className="listProductIcon" />
              <p>{product.name}</p>
              <p>Rs.{product.old_price}</p>
              <p>Rs.{product.new_price}</p>
              <p>{product.category}</p>
              <img onClick={()=>{removeProduct(product.id)}} className="listProductRemoveIcon" src={crossIcon} alt="" />
            </div>
            <hr />
            </>
        })}
      </div>
    </div>
  );
};

export default ListProduct;
