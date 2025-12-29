"use client";

import React, { useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import { motion } from "framer-motion";
import { HashLoader } from "react-spinners";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const chunkArray = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

function ProductList({ prodctList, showSwiper = true }) {
  const [loading, setLoading] = useState(true);
  const [modalImage, setModalImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // ✅ تصفية المنتجات بناءً على البحث
  const filteredProducts = prodctList.filter((product) =>
    product?.title?.toLowerCase().includes(searchTerm.toLowerCase())||
    product?.catagory?.toLowerCase().includes(searchTerm.toLowerCase())||
    product?.price?.toString().includes(searchTerm.toLowerCase())

  );

  const groups = chunkArray(filteredProducts, 10);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <HashLoader size={50} color="#0d9488" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12 relative">
      {/* ✅ شريط البحث */}
      <div className="max-w-md mx-auto mt-4">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-2 border rounded-md shadow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* ✅ صورة بحجم كبير عند الضغط */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setModalImage(null)}
        >
          <img
            src={modalImage}
            alt="Preview"
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}

      {/* ✅ عرض المنتجات المصفّاة */}
      {groups.map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {group.map((item, index) => (
              <ProductItem product={item} key={item.id || index} />
            ))}
          </motion.div>

          {/* ✅ سلايدر بعد أول مجموعة */}
          {groupIndex === 0 && showSwiper && (
            <div className="w-full">
              <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
              >
                {["/banner1.jpg", "/banner2.jpg", "/banner1.jpg"].map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <img
                      src={img}
                      alt={`Banner ${idx + 1}`}
                      className="w-full h-[400px]  rounded-md shadow-md object-cover"
                      
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}

          {/* ✅ صور ثابتة قبل آخر مجموعة */}
          {groupIndex === groups.length - 2 && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {["/banner5 (2).jpg", "/banner4.jpg", "/banner6.jpg"].map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Banner ${idx + 1}`}
                  className="w-full sm:w-1/3 h-[300px] object-cover rounded-md shadow-md cursor-pointer transition hover:scale-105"
                  onClick={() => setModalImage(img)}
                />
              ))}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default ProductList;
