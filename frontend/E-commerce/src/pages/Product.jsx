import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Breadcrums from "../components/Breadcrums/Breadcrums";
import { useParams } from "react-router-dom";
import ProductDisplay from "../components/productDisplay/ProductDisplay";
import DescriptionBox from "../components/DescriptionBox/DescriptionBox";
import RelatedProducts from "../components/ReladetProducts/RelatedProducts";

const Product = () => {
  const { all_products } = useContext(ShopContext);
  const { productId } = useParams();
  // console.log(productId);

  const product = all_products.find((e) => e.id === Number(productId));
  // console.log(product);

  return (
    <div>
      <Breadcrums product={product} />
      <ProductDisplay product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  );
};

export default Product;
