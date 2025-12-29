"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";

export default function Search({product}) {

     const imageUrl = product?.image?.formats?.medium?.url
    ? `http://localhost:1337${product.image.formats.medium.url}`
    : '/fallback.jpg';
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm.trim() !== "") {
        axios
          .get(`http://localhost:1337/api/products?filters[title][$containsi]=${searchTerm}&populate=*`)
          .then((res) => {
            setResults(res.data.data);
          })
          .catch((err) => console.error("❌ Search error:", err));
      } else {
        setResults([]);
      }
    }, 500); // تأخير نصف ثانية لتقليل الضغط

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="p-4">
      <input
        type="text"
        className="w-full p-2 border rounded"
        placeholder="Search for a product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {results.length > 0 && (
        <div className="mt-4 space-y-4">
          {results.map((product) => (
            <div key={product.id} className="border rounded p-3 flex gap-4 items-center">
              <Image
                src={imageUrl}
                alt={product?.title}
                width={80}
                height={80}
                className="rounded object-cover"
              />
              <div className="flex flex-col">
                <h2 className="text-lg font-bold">{product?.title}</h2>
                <p className="text-sm text-gray-600">${product?.price}</p>
                <Link
                  href={`/product/${product.id}`}
                  className="text-indigo-600 text-sm hover:underline mt-1"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
