'use client';
import React from 'react';
import Navbar from '../../components/Navbaar';
import Footer from '../../components/Footer'

const Contact = () => {
  
  return (
    <>
    <Navbar border="true"/>
    <div 
    className="min-h-screen bg-[#fffaf5] flex items-center justify-center px-4">
      <div className="bg-[#fff0e1] shadow-2xl rounded-2xl p-8 max-w-4xl w-full grid md:grid-cols-2 gap-10">
        
        {/* Contact Info Section */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-blue-950">Get in Touch</h2>
          <p className="text-blue-950">
            We'd love to hear from you. Whether you have a question about services, pricing, or anything else — our team is ready to help.
          </p>
          <div className="space-y-2 text-blue-950">
            <p><strong>📍 Address:</strong> 123 Main St, Nashville, TN</p>
            <p><strong>📞 Phone:</strong> (123) 456-7890</p>
            <p><strong>✉️ Email:</strong> contact@yourwebsite.com</p>
          </div>
        </div>

        {/* Contact Form Section */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-blue-950">Name</label>
            <input
              type="text"
              placeholder="Your name"


            
              className="w-full mt-1 px-4 py-2  shadow-md  bg-[white] rounded-full focus:outline-none focus:ring-2 focus:ring-blue-950"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold  text-blue-950">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full mt-1 px-4 py-2 shadow-md rounded-full bg-[white] focus:outline-none focus:ring-2 focus:ring-blue-950"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-blue-950">Message</label>
            <textarea
              placeholder="Your message"
              rows="4"
              className="w-full mt-1 px-4 py-2 shadow-md bg-[white] rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-950"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-2 px-6 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Contact;
