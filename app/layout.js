'use client'

import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import ThemeToggle from "./_components/ThemeToggle";
import RootLayoutClient from "./Spinner/RootLayoutClient";
import { CartContext } from "./_context/CartContext";
import { useState } from "react";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// export const metadata = {
//   title: "My Store | E-commerce App",
//   description: "Buy your favorite products online easily",
// };

export default function RootLayout({ children }) {
  const [cart ,setCart]=useState([])
  return (
    <ClerkProvider>
      <CartContext.Provider value={{cart ,setCart}}>
      <html lang="en">
        <body className="antialiased">
          <RootLayoutClient>
            <Header />
            {/* <ThemeToggle /> */}
             <ToastContainer position="top-right" autoClose={3000} />
            <main className="mb-8">{children}</main>
            <Footer />
          </RootLayoutClient>
        </body>
      </html>
      </CartContext.Provider>
    </ClerkProvider>
  );
}
