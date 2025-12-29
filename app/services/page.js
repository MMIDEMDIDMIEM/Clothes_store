"use client";

import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function ServicesPage() {
  return (
    <main className="p-6 space-y-20 bg-white">
      {/* Title Section */}
      <section className="bg-indigo-600 py-12 text-center rounded-md">
        <h1 className="text-4xl font-bold text-white">Services</h1>
        <p className="text-sm mt-2 text-white">Home &gt; Services</p>
      </section>

      {/* Mission Section */}
      <section className="text-center max-w-3xl mx-auto space-y-3">
        <p className="text-indigo-600 font-bold">Our Services</p>
        <h2 className="text-3xl font-bold">
          Our Mission Is To Make Your{" "}
          <span className="bg-indigo-600 text-white px-2 py-1 rounded">
            Business
          </span>{" "}
          Better Through Technology
        </h2>
      </section>

      {/* Services Grid */}
      <motion.section
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {[
          { title: "Cyber Security", bg: "bg-black", text: "text-white" },
          { title: "IT Management", bg: "bg-indigo-600", text: "text-white" },
          { title: "IT Consultancy", bg: "bg-black", text: "text-white" },
          { title: "Cloud Computing", bg: "bg-black", text: "text-white" },
          { title: "Software Developer", bg: "bg-indigo-600", text: "text-white" },
          { title: "Marketing Strategy", bg: "bg-black", text: "text-white" },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            className={`rounded-lg p-6 shadow-md ${item.bg} ${item.text}`}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis.
            </p>
          </motion.div>
        ))}
      </motion.section>

      {/* Pricing Plan Section */}
      <section className="text-center max-w-3xl mx-auto space-y-3">
        <p className="text-indigo-600 font-medium">Pricing Plan</p>
        <h2 className="text-3xl font-bold">
          We Make IT Simple, Faster, And Less Expensive
        </h2>
        <p className="text-gray-500">
          Donec venenatis nunc nec dui faucibus tempus. Fusce sed interdum dolor.
        </p>
      </section>

      {/* Pricing Cards */}
      <motion.section
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {[
          {
            title: "Basic Plan",
            price: "$500",
            note: "Good For Personal Portfolio",
            features: [
              "Point ut turpis nec lectus",
              "Donec venenatis nunc nec dui",
              "Viverra risus vel gravida",
            ],
            bg: "bg-black text-white",
          },
          {
            title: "Premium Plan",
            price: "$1000",
            note: "Good For Small Company",
            features: [
              "Donec venenatis nunc nec dui",
              "Viverra risus vel gravida maximus",
              "Point ut turpis nec lectus",
            ],
            bg: "bg-gray-100 text-black",
          },
          {
            title: "Corporate Plan",
            price: "$1500",
            note: "Good For Big Company",
            features: [
              "Point ut turpis nec lectus",
              "Donec venenatis nunc nec dui",
              "Viverra risus vel gravida maximus",
            ],
            bg: "bg-white text-black",
          },
        ].map((plan, idx) => (
          <motion.div
            key={idx}
            className={`p-6 rounded-lg shadow-md ${plan.bg}`}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
            <p className="text-indigo-600 text-3xl font-bold mb-2">
              {plan.price}
              <span className="text-base font-medium">/Project</span>
            </p>
            <p className="text-sm mb-4">{plan.note}</p>
            <ul className="text-sm space-y-2 mb-4">
              {plan.features.map((f, i) => (
                <li key={i}>✔ {f}</li>
              ))}
            </ul>
            <button className="bg-indigo-600 text-black px-4 py-2 rounded font-semibold hover:bg-lime-500 transition">
              Choose Plan
            </button>
          </motion.div>
        ))}
      </motion.section>
    </main>
  );
}
