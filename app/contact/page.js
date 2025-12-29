"use client";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import { motion } from "framer-motion";

export default function ContactPage() {
  const contactItems = [
    {
      title: "Email Address",
      icon: <Mail className="w-6 h-6" />,
      lines: ["hello@gomedic.com"],
    },
    {
      title: "Phone Number",
      icon: <Phone className="w-6 h-6" />,
      lines: ["010 90 70 43 96"],
    },
    {
      title: "Office Location",
      icon: <MapPin className="w-6 h-6" />,
      lines: ["Kafr Elshick"],
    },
    {
      title: "Work Day",
      icon: <Clock className="w-6 h-6" />,
      lines: ["Sun - Fri: 09:00 - 17:00", "Sat - Mon: 09:00 - 15:00"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // تأخير 0.3 ثانية بين ظهور كل عنصر
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <main className="bg-white text-gray-700">
      {/* Title Section */}
      <motion.section
        className="bg-indigo-600 text-center py-16 px-4"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-white">Contact Us</h1>
        <p className="mt-4 text-white max-w-xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
        </p>
      </motion.section>

      {/* Contact Info Icons with staggered animation */}
      <motion.section
        className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6 py-12 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {contactItems.map((item, idx) => (
          <motion.div
            key={idx}
            className="space-y-2"
            variants={itemVariants}
            whileHover={{ scale: 1.1, color: "#3b82f6" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-12 h-12 mx-auto bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              {item.icon}
            </div>
            <h3 className="font-semibold text-lg">{item.title}</h3>
            {item.lines.map((line, i) => (
              <p key={i} className="text-sm text-gray-600">{line}</p>
            ))}
          </motion.div>
        ))}
      </motion.section>

      {/* Contact Form */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Form */}
        <div>
          <h2 className="text-2xl font-semibold text-blue-900 mb-4">Get In Touch With Us</h2>
          <p className="text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Name" className="border border-gray-300 px-4 py-2 rounded" />
            <input type="email" placeholder="Email" className="border border-gray-300 px-4 py-2 rounded" />
            <input type="text" placeholder="Phone Number" className="border border-gray-300 px-4 py-2 rounded" />
            <input type="text" placeholder="Subject" className="border border-gray-300 px-4 py-2 rounded" />
            <textarea placeholder="Message" className="md:col-span-2 border border-gray-300 px-4 py-2 rounded h-32"></textarea>
            <button
              type="submit"
              className="md:col-span-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>

        {/* Image */}
        <div className="w-full h-auto rounded-lg overflow-hidden shadow">
          <img
            src="/mmm.jpeg"
            alt="Doctors"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="bg-indigo-600 text-center py-16 px-6"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">
          Get Your Free Medical Checkup. Let's Connect With Us!
        </h2>
        <p className="text-white max-w-xl mx-auto mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
        </p>
        <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">
          CONTACT US
        </button>
      </motion.section>
    </main>
  );
}
