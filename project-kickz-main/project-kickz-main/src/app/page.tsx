"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { fetchAllShoes, fetchShoeDetails, Shoe } from "@/lib/api";

export default function LandingPage() {
  const [shoes, setShoes] = useState<Shoe[]>([]);
  const [activeShoe, setActiveShoe] = useState<Shoe | null>(null);
  const [shoeDetails, setShoeDetails] = useState<Shoe | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function loadShoes() {
      const data = await fetchAllShoes();
      setShoes(data);
      if (data.length > 0) setActiveShoe(data[0]);
    }
    loadShoes();
  }, []);

  const handleShoeClick = async (id: number) => {
    const data = await fetchShoeDetails(id);
    setShoeDetails(data);
    setModalOpen(true);
  };

  const filteredShoes = shoes.filter((shoe) =>
    shoe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!activeShoe) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-200 text-gray-900"
      }`}
    >
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 px-10 py-5 flex justify-between items-center shadow-lg backdrop-blur-md transition ${
          darkMode ? "bg-black/40" : "bg-white/40"
        }`}
      >
        <h1 className="text-3xl font-extrabold tracking-widest bg-gradient-to-r from-pink-400 to-yellow-300 bg-clip-text text-transparent">
          KickZ
        </h1>
        <ul className="hidden md:flex space-x-8 font-medium">
          {["Home", "Catalog", "Team"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className={`hover:text-pink-400 transition duration-300 relative after:content-[''] after:block after:w-0 after:h-[2px] after:bg-pink-400 after:transition-all after:duration-300 hover:after:w-full`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Search Box */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search shoes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`px-4 py-2 rounded-full w-64 transition focus:outline-none focus:ring-2 focus:ring-pink-400 ${
              darkMode
                ? "bg-white/20 text-white placeholder-white/70"
                : "bg-gray-200 text-gray-900 placeholder-gray-500"
            }`}
          />
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-full transition ml-4 ${
            darkMode
              ? "bg-white/10 hover:bg-white/20"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {darkMode ? "🌙" : "☀️"}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-center min-h-screen px-10 md:px-20 pt-20 overflow-hidden">
        {/* Hero Text */}
        <div className="space-y-8 z-10 text-center md:text-left">
          <h2 className="text-6xl md:text-7xl font-extrabold leading-tight bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-300 text-transparent bg-clip-text drop-shadow-lg">
            Step Into <br /> the Future
          </h2>
          <p className="max-w-lg text-lg opacity-80 mx-auto md:mx-0">
            Discover premium sneakers that blend performance, style, and
            innovation. Only at KickZ.
          </p>
          <div className="flex justify-center md:justify-start">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 shadow-lg hover:shadow-pink-500/40 text-lg font-bold transition-transform hover:scale-105">
              Shop Now →
            </button>
          </div>
        </div>

        {/* Hero Shoe */}
        <div className="relative flex justify-center items-center z-10 mt-10 md:mt-0">
          <div className="absolute w-[360px] h-[360px] bg-pink-500 blur-[140px] opacity-40 rounded-full" />
          <Image
            src={activeShoe.thumbnail}
            alt={activeShoe.title}
            width={520}
            height={520}
            className="z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="py-24 px-6 md:px-20">
        <h3 className="text-5xl font-bold text-center mb-20">
          Explore Our Collection
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {filteredShoes.map((shoe) => (
            <div
              key={shoe.id}
              onClick={() => handleShoeClick(shoe.id)}
              className={`relative p-6 rounded-3xl shadow-xl backdrop-blur-xl cursor-pointer group overflow-hidden hover:-translate-y-3 transition-transform duration-300 ${
                darkMode ? "bg-white/10" : "bg-gray-100"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 via-transparent to-yellow-400/20 opacity-0 group-hover:opacity-100 transition duration-500" />
              <Image
                src={shoe.thumbnail}
                alt={shoe.title}
                width={260}
                height={200}
                className="mx-auto rounded-lg group-hover:scale-110 transition-transform duration-500 drop-shadow-lg"
              />
              <div className="mt-6 space-y-2 text-center">
                <h4 className="text-lg font-bold">{shoe.title}</h4>
                <p className="text-sm opacity-70">{shoe.brand}</p>
                <p className="text-pink-400 font-bold text-xl">
                  ${shoe.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {modalOpen && shoeDetails && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div
            className={`rounded-3xl max-w-xl w-full p-8 relative transition ${
              darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
            }`}
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-xl font-bold"
            >
              ✕
            </button>
            <Image
              src={shoeDetails.thumbnail}
              alt={shoeDetails.title}
              width={400}
              height={400}
              className="mx-auto rounded-lg mb-6"
            />
            <h3 className="text-2xl font-bold mb-2">{shoeDetails.title}</h3>
            <p className="text-pink-400 font-bold text-xl mb-4">
              ${shoeDetails.price}
            </p>
            <p>{shoeDetails.description}</p>
          </div>
        </div>
      )}

      {/* Team Section */}
      <section
        id="team"
        className={`py-24 px-6 md:px-20 backdrop-blur-md ${
          darkMode ? "bg-black/20" : "bg-gray-200/40"
        }`}
      >
        <h3 className="text-5xl font-bold text-center mb-16">Meet The Team</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
          {[
            {
              name: "TEERASAK RIPANNO",
              role: "Frontend Developer",
              img: "/images/Person1.jpg",
            },
            {
              name: "THANAKORN THONGSA",
              role: "Backend Developer",
              img: "/images/Person2.png"
            },
            {
              name: "PATIMAKORN SRICHAN",
              role: "Backend Developer",
              img: "/images/Person3.jpg"
            },
            {
              name: "PHATSAKON PANSUWAN",
              role: "Backend Developer",
              img: "/images/Person4.png"
            },
          ].map((member) => (
            <div
              key={member.name}
              className={`relative p-6 rounded-2xl shadow-xl backdrop-blur-md group overflow-hidden hover:-translate-y-2 transition-transform duration-300 text-center ${
                darkMode ? "bg-white/10" : "bg-gray-100"
              }`}
            >
              <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-pink-400/40 group-hover:ring-yellow-400/60 transition-all duration-300">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h4 className="text-xl font-bold">{member.name}</h4>
              <p className="text-sm opacity-70">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
