import React, { createContext, useEffect, useState } from "react";

// import all_product from "../components/assets/Frontend_Assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {}
    for (let index = 0; index < 300+1; index++) {
      cart[index] = 0
      
    }
    return cart
  }

const ShopContextProvider = (props) => {

  const [all_products,setAll_products] = useState([])

  const[cartItem, setCartItem] = useState(getDefaultCart())

  useEffect(()=>{
    fetch('http://localhost:4000/allproducts')
    .then((res)=>res.json()).
    then((data)=>setAll_products(data))

    if(localStorage.getItem('auth-token')){
      fetch('http://localhost:4000/getcart',{
        method:'POST',
        headers:{
          Accept:'application/form-data',
          'auth-token':`${localStorage.getItem('auth-token')}`,
          'Content-Type':'applicaton/json',
        },
        body:"",
      }).then((res)=>res.json())
      .then((data)=>setCartItem(data))
    }
  },[])
  
  const addToCart = (itemId) => {
    setCartItem ((prev) => ({...prev,[itemId]:prev[itemId]+1}))
    if(localStorage.getItem('auth-token')){
      fetch('http://localhost:4000/addtocart',{
        method:'POST',
        headers:{
          Accept:'application/form-data',
          'auth-token':`${localStorage.getItem('auth-token')}`,
          'Content-type':'application/json',
        },
        body:JSON.stringify({'itemId':itemId})
      })
      .then((res)=>res.json())
      .then((data)=>console.log(data))
    }
  }
  // console.log(cartItem);
  
  const removeFromCart = (itemId) => {
    setCartItem ((prev) => ({...prev,[itemId]:prev[itemId]-1}))
    if(localStorage.getItem('auth-token')){
      fetch('http://localhost:4000/removefromcart',{
        method:'POST',
        headers:{
          Accept:'application/form-data',
          'auth-token':`${localStorage.getItem('auth-token')}`,
          'Content-type':'application/json',
        },
        body:JSON.stringify({'itemId':itemId})
      })
      .then((res)=>res.json())
      .then((data)=>console.log(data))
    }
  }

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for(const item in cartItem){
      if(cartItem[item]>0){
        let itemInfo = all_products.find((product)=>product.id===Number(item))
        totalAmount += itemInfo.new_price * cartItem[item]
      }
    }
    return totalAmount;
  }

  const getTotalCartItems = () => {
    let totalItems = 0;
    for(const item in cartItem){
      if(cartItem[item]>0){
        totalItems += cartItem[item]
      }
    }
    return totalItems
  }
  
  // console.log(cartItem);
  const contextValue = { getTotalCartItems,getTotalCartAmount,all_products,cartItem,addToCart,removeFromCart };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
