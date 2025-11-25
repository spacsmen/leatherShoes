'use client';
import React from 'react';
import Navbar from '../../components/Navbaar';
import Footer from '../../components/Footer';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

export default function Blog() {
  // Sample blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "10 Essential Tips for New Pet Parents",
      excerpt: "Bringing a new pet home is exciting but can be overwhelming. Here are 10 essential tips to help you and your new furry friend get off to a great start.",
      image: "/images/dog.png",
      author: "Dr. Sarah Johnson",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Pet Care"
    },
    {
      id: 2,
      title: "Best Dog Food Brands for 2024",
      excerpt: "Choosing the right food for your dog is crucial for their health and happiness. We've reviewed the top dog food brands to help you make an informed decision.",
      image: "/images/cat.png",
      author: "Pet Nutrition Expert",
      date: "March 12, 2024",
      readTime: "8 min read",
      category: "Nutrition"
    },
    {
      id: 3,
      title: "How to Groom Your Cat at Home",
      excerpt: "Regular grooming is essential for your cat's health and comfort. Learn the proper techniques for grooming your feline friend safely at home.",
      image: "/images/birds.png",
      author: "Grooming Specialist",
      date: "March 10, 2024",
      readTime: "6 min read",
      category: "Grooming"
    },
    {
      id: 4,
      title: "Creating the Perfect Bird Habitat",
      excerpt: "Birds need a stimulating and safe environment to thrive. Discover how to create the perfect habitat for your feathered friends.",
      image: "/images/fish.png",
      author: "Avian Expert",
      date: "March 8, 2024",
      readTime: "7 min read",
      category: "Bird Care"
    },
    {
      id: 5,
      title: "Fish Tank Maintenance Guide",
      excerpt: "Proper fish tank maintenance is key to keeping your aquatic pets healthy. Follow this comprehensive guide for a clean and thriving aquarium.",
      image: "/images/reptiles.png",
      author: "Aquarium Specialist",
      date: "March 5, 2024",
      readTime: "10 min read",
      category: "Aquarium Care"
    },
    {
      id: 6,
      title: "Reptile Care Basics for Beginners",
      excerpt: "Reptiles make fascinating pets but require specific care. Learn the basics of reptile care to ensure your scaly friend lives a long, healthy life.",
      image: "/images/hasmstr.png",
      author: "Reptile Expert",
      date: "March 3, 2024",
      readTime: "9 min read",
      category: "Reptile Care"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-950 to-blue-800 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Pet Care Blog</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Expert advice, tips, and insights to help you give your pets the best care possible
          </p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Blog Image */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Blog Content */}
              <div className="p-6">
                {/* Category */}
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                
                {/* Title */}
                <h2 className="text-xl font-bold text-blue-950 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                
                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                {/* Meta Information */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                {/* Read More Button */}
                <button className="flex items-center gap-2 text-blue-950 font-semibold hover:text-blue-700 transition-colors">
                  Read More
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-blue-950 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
            Load More Articles
          </button>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-blue-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-950 mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest pet care tips, product updates, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}