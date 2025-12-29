'use client'

import React, { useEffect, useState } from 'react'
import ProductList from './ProductList'
import ProductApi from '../_utils/ProductApi'
import Search from '../_components/Search'

function ProductSection() {
 
    const [prodctList,setProdutList]=useState([])

   useEffect (()=>{
    getLatestProducts_()
   },[])
    const getLatestProducts_=()=>{
        ProductApi.getLatestProducts().then(res=>{
            console.log(res.data.data)
            setProdutList(res.data.data)
        })
    }
  return (
       
    <>
     
     {/* <Search/> */}
    

    <div className='px-10 lg:mt-[70px] md:px-20'>
      <h2 className=' font-[700] my-4 text-2xl'>Our latest products</h2>
      {/* <ProductList  prodctList={prodctList}/> */}
      <ProductList prodctList={prodctList} showSwiper={true} />

    </div>
    
    </>
  )
}

export default ProductSection
