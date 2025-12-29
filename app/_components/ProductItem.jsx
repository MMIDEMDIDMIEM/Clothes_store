"use client";

import React from 'react';
import Image from 'next/image';
import { Logs } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

function ProductItem({ product }) {
  const imageUrl = product?.image?.formats?.medium?.url
    ? `http://localhost:1337${product.image.formats.medium.url}`
    : '/fallback.jpg';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      className="bg-gray-50 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 p-1 border-teal-500 hover:border hover:cursor-pointer"
    >
      <Link href={`/productDetails/${product?.documentId}`}>
        <div className="w-full h-48 relative overflow-hidden group rounded-t-md">
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transform transition-transform duration-500 scale-100 group-hover:scale-110"
            sizes="100vw"
          />
        </div>
        <div className="flex justify-between p-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-800 truncate clamp-2">{product.title}</h2>
            <h2 className="text-xs text-gray-500 mt-1 flex gap-1.5">
              <Logs className="w-4 h-4" />
              {product.catagory}
            </h2>
          </div>
          <h2>Price: {product.price}</h2>
        </div>
      </Link>
    </motion.div>
  );
}

export default ProductItem;
