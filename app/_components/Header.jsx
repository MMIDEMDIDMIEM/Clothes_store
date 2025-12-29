"use client";

import React, { useContext, useEffect, useState } from "react";
import Image from "next/image";
import { useUser, UserButton } from "@clerk/nextjs";
import { ShoppingCart, Heart } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {CartContext} from '../_context/CartContext'
import CartApis from "../_utils/CartApis";
import Cart from "./Cart";
function Header() {
  const { user } = useUser();

  useEffect(()=>{
    user&&getCartItem()
  },[user])
   
  const getCartItem=()=>{
    CartApis.getUserCartItems(user.primaryEmailAddress.emailAddress)
    .then(res=>{
      console.log("response from cart",res.data.data)

      res.data.data.forEach(citem=>{
        setCart((oldCart=>[
          ...oldCart,
          {
            id:citem.id,
            product:citem.products[0]

          }
        ]))
      })
    })
  }


  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openCart,setOpenCart]=useState(false);
  const pathname = usePathname();

const { cart, setCart } = useContext(CartContext);
  // إخفاء الهيدر في صفحات تسجيل الدخول/التسجيل
  const isAuthPage = pathname.includes("sign-in") || pathname.includes("sign-up");

  if (isAuthPage) return null;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div>
      <header className="bg-white mb-2">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 shadow-md">
          <div className="flex h-16 items-center justify-between">
            <div className="md:flex md:items-center md:gap-12">
              <Link href="/">
                <Image src="/logo.svg" alt="Logo" width={160} height={40} />
              </Link>
            </div>

            <div className="hidden md:block">
              <nav aria-label="Global">
                <ul className="flex items-center gap-6 text-sm">
                  <li><Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link></li>
                  <li><Link href="/products" className="text-gray-500 hover:text-gray-700">Products</Link></li>
                  <li><Link href="/services" className="text-gray-500 hover:text-gray-700">Services</Link></li>
                  <li><Link href="/contact" className="text-gray-500 hover:text-gray-700">Contact Us</Link></li>
                </ul>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              {!user ? (
                <div className="sm:flex sm:gap-4">
                  <Link href="/sign-in">
                    <span className="rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm">
                      Login
                    </span>
                  </Link>
                  <div className="hidden sm:flex">
                    <Link href="/sign-in">
                      <span className="rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-500">
                        Register
                      </span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="flex gap-4 items-center">
                  <Heart />
                  
                  <h2 className="relative flex"> 
                     <ShoppingCart onClick={()=>setOpenCart(!openCart)} />
                  <p className="absolute bottom-3 left-3 px-0.5 text-white bg-indigo-600 rounded-[50%]">{cart.length}</p> </h2>
                  {openCart&& <Cart/>}
                  <UserButton />
                  
                </div>
              )}

              {/* زر القائمة الجانبية للموبايل */}
              <div className="block md:hidden">
                <button
                  className="rounded-sm bg-gray-100 p-2 text-gray-500 transition hover:text-gray-600/75"
                  onClick={toggleMenu}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* القائمة الجانبية للموبايل */}
      {isMenuOpen && (
        <div className="md:hidden">
          <nav aria-label="Mobile Menu" className="bg-white shadow-md">
            <ul className="flex flex-col items-center gap-6 text-sm py-4">
              <li><Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link></li>
              <li><Link href="/products" className="text-gray-500 hover:text-gray-700">Products</Link></li>
              <li><Link href="/favorites" className="text-gray-500 hover:text-gray-700">Favorite</Link></li>
              <li><Link href="/services" className="text-gray-500 hover:text-gray-700">Services</Link></li>
              <li><Link href="/projects" className="text-gray-500 hover:text-gray-700">Projects</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-gray-700">Contact Us</Link></li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}

export default Header;
