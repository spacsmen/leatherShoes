'use client';
import React from 'react';
import Navbar from '../../components/Navbaar';
import Footer from '../../components/Footer';

const About = () => {
  return (
    <>
      <Navbar border="false"/>
      <div className="bg-[#fffaf5] text-gray-800 pt-12">
   
        {/* Hero Section */}
        <div className="relative h-[400px] max-w-5xl mx-auto bg-blue-900 text-white flex items-center justify-center rounded-3xl overflow-hidden">
          <img
            src="/images/aboutbanner.jpg"
            alt="Team"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold">About Us</h1>
          </div>
        </div>

        {/* Stats and Content Section */}
        <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-12 items-center">
          
          {/* Stats */}
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl font-bold text-gray-900">10k+</h2>
              <p className="text-gray-500 border-b">Happy Pets & Owners</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">500+</h2>
              <p className="text-gray-500 border-b">Pet Products</p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900">5+</h2>
              <p className="text-gray-500 border-b">Years of Experience</p>
            </div>
          </div>
          
          {/* Image with Simple Background */}
          <div className="relative">
            {/* Simple Square Background */}
          
            
            {/* Main Image */}
            <div className="relative z-8  rounded-xl p-2 ">
              <img
                src="/images/bgh.png"
                alt="Pet store team"
                className="rounded-lg h-[400px] object-cover w-full"
              />
            </div>
            
            {/* Gradient Overlay */}
            <div className='absolute bottom-[-1px] right-0 w-full h-[40px] bg-gradient-to-t to-transparent from-[#fffaf5] z-20'></div>
          </div>

          {/* Content with CTA */}
          <div>
            <p className="text-sm uppercase text-blue-600 font-semibold mb-2">About Our Pet Store</p>
            <h2 className="text-3xl font-bold mb-4">Your Trusted<br/>Pet Care Partner<br/> Since 2019</h2>
            <p className="text-gray-600 mb-6 text-md">
              We're passionate about providing the best products and care for your beloved pets. From premium food to cozy beds, toys, and everything in between, we ensure your pets get the love and care they deserve.
            </p>
            <button className="bg-orange-500 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-medium transition hover:animate-bounce">
              Shop Now →
            </button>
          </div>
        </div>
      </div>  
      <Footer />
    </>
  );
};

export default About;
