'use client'

import ProductApi from '../../_utils/ProductApi';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

import ProductBanner from '../_components/ProductBanner';
import ProductInfo from '../_components/ProductInfo';

 import BreadCrumb from '../../_components/BreadCrumb';


import ProductList from '../../_components/ProductList';


function ProductDetails() {
  const params = useParams();

 

  const [productDetails , setProductDetails]=useState({})
  const [prodctList , setProductLIst]=useState([])


  useEffect(() => {
    getProductById_();
  }, [params?.productId]);

  const getProductById_ = () => {
    ProductApi.getProductById(params?.productId)
      .then(res => {
        console.log('product item', res.data.data);

        setProductDetails(res.data.data)
        getProductListByCategory(res.data.data)
      });
  };

  const getProductListByCategory=(product)=>{
    ProductApi.getProductByCatogry(product.catagory)
    .then(res=>{
      console.log(res.data.data)
      setProductLIst(res.data.data)
    })
  
  }

  return (
    <div className='px-10 py-8 md:px-28'>
       <BreadCrumb/> 

        

        <div className='grid grid-cols-1 gap-5 sm:gap-0 sm:grid-cols-2 mt-10 md:flex-row justify-around'>
          <ProductBanner product={productDetails}/>
          <ProductInfo product={productDetails}/>
        </div>

        <div>
          <h2 className='mt-24 text-2xl mb-4'>simlar products</h2>
          {/* <ProductList prodctList={prodctList}/> */}
          <ProductList prodctList={prodctList} showSwiper={false} />

          
        </div>
    </div>
  );
}

export default ProductDetails;
