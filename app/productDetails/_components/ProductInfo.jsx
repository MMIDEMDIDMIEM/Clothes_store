"use client";

import React, { useContext } from 'react';
import { ShoppingCart, BadgeCheck, AlertOctagon, View } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import CartApis from '../../_utils/CartApis';
import { CartContext } from '../../_context/CartContext';
import { toast } from 'react-toastify';

function ProductInfo({ product }) {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const { cart, setCart } = useContext(CartContext);

  if (!isLoaded) return null;

  const isAlreadyInCart = cart.some(
    (item) => item.product?.documentId === product?.documentId
  );

  const handleAddToCart = () => {
    if (!user) {
      router.push('/sign-in');
    } else if (isAlreadyInCart) {
      alert("This product is already in the cart.");
    } else {
      const data = {
        data: {
          username: user.fullName,
          email: user.primaryEmailAddress.emailAddress,
          products: [product?.documentId],
        },
      };

      CartApis.addToCart(data)
        .then((res) => {
          if (res?.data?.data?.id) {
            setCart((oldCart) => [
              ...oldCart,
              {
                id: res.data.data.id,
                product,
              },
            ]);

       toast.success("Product added to cart!");  
              } else {
            console.warn("No ID returned from backend.");
          }
        })
        .catch((error) => {
          toast.error("Failed to add product to cart");
          console.log('error', error);
        });
    }
  };

  return (
    <div className='lg:ml-4'>
      <h2 className='text-[25px] font-bold'>{product?.title || 'No title available'}</h2>
      <h2 className='text-[15px] text-gray-700'>{product.catagory}</h2>
      <h2 className='text-[15px] mt-5 mb-4'>{product.description}</h2>
      <h2 className='text-[15px] text-gray-500 flex gap-2 items-center'>
        {product?.instantDelivery ? <BadgeCheck className='text-green-500' /> : <AlertOctagon />}
        Eligable for instant delivery
      </h2>
      <h2 className='text-[32px] text-indigo-600 mt-3'>$ {product.price}</h2>

      <div className='flex justify-between'>
        <button
          onClick={handleAddToCart}
          disabled={isAlreadyInCart}
          className={`flex gap-2 p-3 rounded-lg text-white 
            ${isAlreadyInCart ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-500"}`}
        >
          <ShoppingCart /> {isAlreadyInCart ? "Already in Cart" : "Add To Cart"}
        </button>
        
        <Link
          href={`/try-on/${product?.documentId}`}
          className='flex gap-2 p-3 rounded-lg text-white hover:bg-indigo-500 bg-indigo-600'
        >
          <View /> Try On
        </Link>
      </div>
    </div>
  );
}

export default ProductInfo;
