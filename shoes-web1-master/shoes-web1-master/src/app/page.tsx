"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { fetchAllShoes, Shoe } from "@/lib/api";

export default function LandingPage() {
  const [shoes, setShoes] = useState<Shoe[]>([]);
  const [activeShoe, setActiveShoe] = useState<Shoe | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    async function loadShoes() {
      const data = await fetchAllShoes();
      setShoes(data);
      if (data.length > 0) setActiveShoe(data[0]);
    }
    loadShoes();
  }, []);

  if (!activeShoe) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-12 h-12 border-4 border-white border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-200 text-gray-900"
      }`}
    >
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md px-10 py-5 flex justify-between items-center shadow-md">
        <h1 className="text-3xl font-extrabold tracking-widest">KickZ</h1>
        <ul className="hidden md:flex space-x-8 font-medium">
          {["Home", "Catalog", "Brands", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-pink-400 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex space-x-4 items-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-full"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative flex flex-col md:flex-row items-center justify-center md:justify-between min-h-screen px-10 md:px-20 pt-20 overflow-hidden"
      >
        {/* Gradient Lights */}
        <motion.div
          className="absolute w-[600px] h-[600px] bg-pink-500 rounded-full blur-[200px] opacity-30 top-20 left-10"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] bg-yellow-400 rounded-full blur-[200px] opacity-20 bottom-20 right-10"
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8 z-10 text-center md:text-left"
        >
          <h2 className="text-6xl md:text-7xl font-extrabold leading-tight bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-300 text-transparent bg-clip-text">
            Step Into <br /> the Future
          </h2>
          <p className="max-w-lg text-lg opacity-80 mx-auto md:mx-0">
            Discover premium sneakers that blend performance, style, and
            innovation. Only at ShoeX.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
            
            <div className="opacity-70">🔥 Limited Edition Available</div>
          </div>
        </motion.div>

        {/* Hero Shoe */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShoe.id}
            initial={{ opacity: 0, y: 50, rotate: -20 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -50, rotate: 20 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center z-10 mt-10 md:mt-0"
          >
            <div className="absolute w-[320px] h-[320px] bg-pink-500 blur-[120px] opacity-40 rounded-full" />
            <Image
              src={activeShoe.thumbnail}
              alt={activeShoe.title}
              width={520}
              height={520}
              className="z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Catalog Section */}
      <section
        id="catalog"
        className="py-24 px-6 md:px-20 bg-black/10 backdrop-blur-xl"
      >
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Explore Our Collection
        </motion.h3>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {shoes.slice(0, 8).map((shoe) => (
            <motion.div
              key={shoe.id}
              variants={itemVariants}
              onClick={() => setActiveShoe(shoe)}
              className="relative bg-white/10 dark:bg-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-md cursor-pointer group overflow-hidden hover:-translate-y-2 transition-transform duration-300"
            >
              <Image
                src={shoe.thumbnail}
                alt={shoe.title}
                width={250}
                height={180}
                className="mx-auto rounded-lg group-hover:scale-110 transition-transform duration-300"
              />
              <div className="mt-4 space-y-1 text-center">
                <h4 className="text-lg font-semibold">{shoe.title}</h4>
                <p className="text-sm opacity-70">{shoe.brand}</p>
                <p className="text-pink-400 font-bold">${shoe.price}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Brands Section */}
      <section id="brands" className="py-24 px-6 md:px-20">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-14"
        >
          Our Trusted Brands
        </motion.h3>
        <div className="overflow-hidden relative">
          <div className="flex space-x-20 animate-marquee">
            {["nike", "adidas", "puma", "reebok", "newbalance"].map((brand) => (
              <Image
                key={brand}
                src={`/brands/${brand}.png`}
                alt={brand}
                width={160}
                height={80}
                className="opacity-60 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0 hover:scale-110"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}