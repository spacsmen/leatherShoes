'use client';
import React from 'react';
import { FiSearch } from 'react-icons/fi';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="bg-[#fffaf5] px-5 py-16 w-full">
      <div className=" flex flex-col-reverse md:flex-row items-center justify-between gap-12 max-w-5xl mx-auto">
        {/* Left: Text + Search */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-3xl text-blue-950 mb-6 leading-tight font-semibold">
            The best place to buy top quality <br /> products for your pets
          </h1>
          <p className="text-lg text-blue-950 mb-8">
            Shop by pet, brand or products on sale!
          </p>

          {/* Search Box */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center bg-white rounded-full shadow-lg px-4 py-3 w-full max-w-md">
              <FiSearch className="text-blue-950 text-2xl mr-3" />
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-full outline-none text-blue-950 text-sm bg-transparent"
              />
            </div>
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition">
              Search
            </button>
          </div>
        </div>

        {/* Right: Dog Image */}
        <div className="flex-1 flex justify-center">
          <div className="bg-yellow-500 rounded-[40%] p-4 w-72 h-96 flex items-center justify-center">
            <Image
              src="/images/dog.png" // ✅ use string path for /public image
              alt="Dog wearing sweater"
              className="rounded-[40%] object-cover"
              width={300}
              height={380}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
