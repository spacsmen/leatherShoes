'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const faqsData = [
  {
    question: 'What types of pets do you cater to?',
    answer: 'We offer products for dogs, cats, fish, birds, small pets (hamsters, rabbits, guinea pigs), and reptiles. Our comprehensive range ensures we have everything your beloved pets need.',
    icon: '🐾'
  },
  {
    question: 'Do you offer delivery services?',
    answer: 'Yes, we provide fast and reliable delivery services. Standard delivery takes 2-3 business days, and we also offer express delivery for urgent orders. Free shipping is available on orders over $50.',
    icon: '🚚'
  },
  {
    question: 'Are your pet products safe and certified?',
    answer: 'Absolutely! All our products meet the highest safety standards and are certified by relevant pet safety organizations. We only stock products from reputable brands that prioritize pet health and safety.',
    icon: '✅'
  },
  {
    question: 'What is your return policy for pet products?',
    answer: 'We offer a 30-day return policy for most products. If your pet doesn\'t like a product or if there\'s any issue, you can return it for a full refund or exchange. Food items must be unopened and in original packaging.',
    icon: '🔄'
  }
];

const Faqs = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };
 
  return (
    <div className="min-h-screen bg-[#fff3e5] px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-950 rounded-full mb-6 shadow-lg">
            <span className="text-2xl">❓</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-950 transparent mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to know about our pet products and services
          </p>
        </div>
           

        {/* FAQs Container */}
        <div className="space-y-6">
          {faqsData.map((faq, index) => (
            <div
              key={index}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-700 ease-out hover:shadow-2xl hover:scale-[1.02] ${
                hoveredIndex === index 
                  ? 'bg-[#fde7cb] border-2 border-blue-200 shadow-blue-100' 
                  : 'bg-white/80 backdrop-blur-sm border border-gray-100'
              }`}
            >
              {/* Background decoration */}
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 transition-opacity duration-500 ease-out ${
                hoveredIndex === index ? 'opacity-100' : 'group-hover:opacity-50'
              }`} />
              
              <div className="relative p-6">
                <div className="w-full text-left focus:outline-none focus:ring-4 focus:ring-blue-200 focus:ring-opacity-50 rounded-xl p-2 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-500 ease-out ${
                      hoveredIndex === index 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-110' 
                        : 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 group-hover:from-blue-200 group-hover:to-purple-200 scale-100'
                    }`}>
                      {faq.icon}
                    </div>
                    
                    {/* Question */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold text-lg transition-colors duration-300 ${
                        hoveredIndex === index 
                          ? 'text-blue-900' 
                          : 'text-gray-800 group-hover:text-blue-700'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>
                    
                    {/* Toggle Icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ease-out ${
                        hoveredIndex === index 
                          ? 'bg-blue-500 text-white rotate-45 scale-110' 
                          : 'bg-gray-100 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 scale-100'
                      }`}>
                        <svg 
                          className={`w-4 h-4 transition-all duration-500 ease-out ${
                            hoveredIndex === index ? 'rotate-45' : 'rotate-0'
                          }`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Answer */}
                <div 
                  className={`overflow-hidden transition-all duration-700 ease-out ${
                    hoveredIndex === index 
                      ? 'max-h-[500px] opacity-100 mt-6' 
                      : 'max-h-0 opacity-0 mt-0'
                  }`}
                >
                  <div className="pl-16 transform transition-transform duration-700 ease-out">
                    <div className={`bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-l-4 border-blue-400 transition-all duration-700 ease-out ${
                      hoveredIndex === index ? 'translate-y-0' : '-translate-y-4'
                    }`}>
                      <p className="text-gray-700 leading-relaxed text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our friendly team is here to help you find the perfect products for your pets
            </p>
            <Link href="/contact" className="inline-block">
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:cursor-pointer">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faqs;
