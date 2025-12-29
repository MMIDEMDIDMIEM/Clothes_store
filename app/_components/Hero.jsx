"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="bg-white lg:grid lg:h-screen lg:place-content-center md:h-auto">
      <div className="mx-auto w-screen max-w-[100%] px-2 py-2 sm:px-6 sm:py-4 lg:px-8 lg:py-32 flex flex-col lg:flex-row justify-center items-center gap-4">

        {/* Main Image with animation (Zoom + Rotate) */}
        <motion.div
          className="flex-shrink-0 lg:mt-[40px]"
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Image
            className="rounded-2xl"
            src="/image 3.png"
            alt="MAIN"
            width={700}
            height={600}
          />
        </motion.div>

        {/* Side Images with animation (Bounce In + Hover Rotate) */}
        <motion.div
          className="flex flex-row gap-4 h-full items-center lg:flex-col lg:mt-[200px]"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {[1, 2].map((_, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 60, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ rotate: 5, scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image
                className="rounded-2xl"
                src="/image 4.png"
                alt={`MA${i + 1}`}
                width={250}
                height={350}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
