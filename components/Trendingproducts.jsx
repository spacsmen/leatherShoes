"use client";
import React from "react";
import { FaPaw } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";

const products = [
  {
    id: 1,
    title: "Heated dog bed & blanket",
    image: "images/blanket.jpg",
    price: "$8.99",
    oldPrice: "$13.99",
  },
  {
    id: 2,
    title: "Chicken treats",
    image: "images/chicken.jpg",
    price: "$8.99",
    oldPrice: "$13.99",
  },
  {
    id: 3,
    title: "Warm dog bed",
    image: "images/Warm dog bed.jpg",
    price: "$8.99",
    oldPrice: "$13.99",
  },
  {
    id: 4,
    title: "Barf raw meat crackers",
    image: "images/rawmeat.jpg",
    price: "$8.99",
    oldPrice: "$13.99",
  },
  {
    id: 5,
    title: "Bird feed",
    image: "images/bfeed.jpg",
    price: "$8.99",
    oldPrice: "$13.99",
  },
  {
    id: 6,
    title: "Bone toy",
    image: "images/btoy.jpg",
    price: "$8.99",
    oldPrice: "$13.99",
  },
];

const TrendingSection = () => {
  return (
    <section className="px-6 py-12 bg-[#FFF3E5]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Column */}
        <div>
          {/* Special Offers */}
          <div className="rounded-2xl p-4">
            <div className="flex items-center gap-2 font-bold text-lg text-blue-950">
              <FaPaw /> Special offers
            </div>
            <div className="mt-4 bg-[#DFF1FF] p-4 rounded-2xl h-full flex flex-col gap-6 items-center justify-center text-center">
              <span className="text-xl font-semibold text-navy">
                Dog Treats
              </span>
              <span className="text-sm text-gray-500">by Dr. Dogg</span>
              <div className="relative w-30 h-30">
                <div className="w-30 h-30 bg-yellow-300 overflow-hidden rounded-full flex items-center justify-center ">
                  <img
                    src="/images/dog.png"
                    alt="Dog"
                    className="w-34 h-34 rounded-full object-cover"
                  />
                </div>
                <div className="absolute top-[-8px] right-[-20px] md:top-[-15px] md:right-[-40px] flex justify-between items-center bg-orange-500 text-white text-xs md:text-base font-bold p-2 md:p-4 aspect-square rounded-full">
                  <div className="h-full w-auto aspect-square text-center leading-tight">
                    30%<br /> OFF
                  </div>
                </div>
              </div>
              <button className="bg-sky-500 text-white font-semibold py-2 px-8 rounded-3xl hover:bg-sky-600 transition">
                Shop Now
              </button>
            </div>
          </div>

          {/* New Brand */}
          <div className="bg-[#FBEAFF] p-4 rounded-2xl shadow flex flex-col items-center text-center mt-6">
            <h3 className="text-lg font-bold text-navy mb-1">New Brand in!</h3>
            <p className="text-sm text-gray-600 mb-2">Meet Mr. Whiskerrr</p>
            <div className="relative w-30 h-30">
              <img src="images/cat.png" alt="Cat" className="rounded-full" />
              <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                30% OFF
              </span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-3 space-y-6">
          {/* Heading */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-lg text-navy">
              <FaPaw /> Trending products
            </div>
            <div className="space-x-2">
              <button className="px-3 py-1 bg-white shadow rounded-full">‹</button>
              <button className="px-3 py-1 bg-white shadow rounded-full">›</button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-[#fffaf5] rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
              >
                <div className="relative group">
                  <div className="relative w-full h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:animate-pulse"></div>
                  </div>
                  <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#fffaf5] px-4 py-2 rounded-full text-sm font-medium shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-50">
                    Add to cart
                  </button>
                </div>
                <div className="p-4">
                  <h4 className="text-md font-semibold text-navy truncate">
                    {product.title}
                  </h4>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-orange-600 font-bold">
                      {product.price}
                    </span>
                    <span className="text-gray-400 line-through text-sm">
                      {product.oldPrice}
                    </span>
                  </div>
                </div>
                <div className="px-4 pb-4 flex justify-end">
                  <FiHeart className="text-gray-400 hover:text-red-500 cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
