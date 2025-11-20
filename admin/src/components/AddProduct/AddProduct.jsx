import React from 'react'
import './AddProduct.css'
import uploadArea from '../../assets/Admin_Assets/upload_area.svg'
import { useState } from 'react'

const AddProduct = () => {

const [image,setImage] = useState(false)

const [productDetails, setProductDetails] = useState({
    name:"",
    image:"",
    category:"women",
    new_price:"",
    old_price:""
})

const imageHandler = (e) => {
    setImage(e.target.files[0])
}

const changeHandler = (e) => {
    setProductDetails({...productDetails,[e.target.name]:e.target.value})
}

const AddProduct = async () => {
  console.log(productDetails);
  let responseData;
  let product = productDetails;

  let formData = new FormData()
  formData.append('product',image)

  await fetch('http://localhost:4000/upload',{
    method:'POST',
    headers:{
      Accept:'application/json',
    },
    body:formData,
  }).then((resp) => resp.json()).then((data)=>{responseData=data})

  if(responseData.success){
    product.image = responseData.image_url
    console.log(product);
    await fetch('http://localhost:4000/addproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type': 'application/json',
      },
      body:JSON.stringify(product),
    }).then((resp)=>resp.json()).then((data)=>{
      data.success?alert("Product Added"):alert("Failed")
    })
  }
}

  return (
    <div className='Addproduct'>
      <div className="addProductItems">
        <p>Product title</p>
        <input value={productDetails.name} onChange={changeHandler} type="text" placeholder='Type Here' name='name' />
      </div>
      <div className="addProductPrice">
        <div className="addProductItems">
            <p>Price</p>
            <input value={productDetails.old_price} onChange={changeHandler} type="text" name='old_price' placeholder='Type here' />
        </div>
        <div className="addProductItems">
            <p>Offer Price</p>
            <input value={productDetails.new_price} onChange={changeHandler} type="text" name='new_price' placeholder='Type here' />
        </div>
      </div>
      <div className="addProductItems">
        <p>Product Category</p>
        <select value={productDetails.category} onChange={changeHandler} name="category" className='addProductSelector'>
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="kid">Kid</option>
        </select>
      </div>
      <div className="addProductItems">
        <label htmlFor="file-input">
            <img src={image?URL.createObjectURL(image):uploadArea} className='addProductThumbnail' alt="" />
        </label>
        <input onChange={imageHandler} type="file" name="image" id="file-input" hidden />
      </div>
      <button onClick={() => {AddProduct()}} className='addProductButton'>ADD</button>
    </div>
  )
}

export default AddProduct
