'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { FiSearch, FiUser, FiShoppingCart } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({border}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sample search suggestions - replace with your actual data
  const searchSuggestions = [
    'Dog Food', 'Cat Toys', 'Bird Cages', 'Pet Beds', 'Dog Collars',
    'Cat Litter', 'Fish Food', 'Pet Treats', 'Grooming Tools'
  ];

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => !prev);
  };

  const toggleSearch = () => {
    setSearchOpen((prev) => {
      if (!prev) {
        setSearchQuery('');
      }
      return !prev;
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Here you can implement your search logic
      console.log('Searching for:', searchQuery);
      // For now, just close the search modal
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
      if (e.key === '/' && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [searchOpen]);

  return (
    <div className="bg-[#fffaf5] w-full">
      <nav className={`flex items-center justify-between py-4 max-w-5xl mx-auto ${ border? "border-b-3 border-blue-950 ":" "} px-4 md:px-0`}>
        {/* Logo */}
        <Link href="/" className="text-3xl text-blue-950">🐾</Link>
       
      
        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 text-sm font-semibold tracking-wider text-blue-950 uppercase">
          <li><Link href="/" className="hover:underline">Home</Link></li>

          {/* Categories with Hover Dropdown */}
          <li className="relative group">
            <button className="hover:underline">Categories</button>
            <div className="absolute left-0 mt-2 w-45 bg-[#fde7cb] shadow-lg rounded-md opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-opacity duration-300 z-100 hover:cursor-grab">
              <Link href="#" className="block px-4 py-2 text-sm text-blue-900 hover:bg-blue-100">DOGS</Link>
              <Link href="#" className="block px-4 py-2 text-sm text-blue-900 hover:bg-blue-100">CATS</Link>
              <Link href="#" className="block px-4 py-2 text-sm text-blue-900 hover:bg-blue-100">BIRDS</Link>
            </div>
          </li>

          <li><Link href="/aboutus" className="hover:underline">About</Link></li>
          <li><Link href="/blog" className="hover:underline">Blog</Link></li>
          <li><Link href="/contact" className="hover:underline">Contact</Link></li>
        </ul>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-6 text-2xl text-blue-950">
          <button 
            onClick={toggleSearch}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            title="Search (Press /)"
          >
            <FiSearch className="cursor-pointer" />
            <span className="text-xs text-gray-500 hidden lg:inline">/</span>
          </button>
          <FiShoppingCart className="cursor-pointer" />
          <Link href="/login">
            <FiUser className="cursor-pointer" />
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex md:hidden items-center gap-4 text-2xl text-blue-950">
          <button onClick={toggleSearch}>
            <FiSearch className="cursor-pointer" />
          </button>
          <button onClick={toggleMobileMenu}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Enhanced Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-transparent backdrop-blur-sm z-50 flex items-start justify-center pt-20"
            onClick={toggleSearch}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
              className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg mx-4 border border-gray-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-blue-950">Search Products</h3>
                <button 
                  onClick={toggleSearch} 
                  className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors"
                  title="Close (Esc)"
                >
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for pet products..."
                    className="w-full px-4 py-4 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                    autoFocus
                  />
                  <FiSearch 
                    size={20} 
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" 
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-950 hover:text-blue-700 p-1 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <FiSearch size={18} />
                  </button>
                </div>

                {/* Search Suggestions */}
                {!searchQuery && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 font-medium">Popular searches:</p>
                    <div className="flex flex-wrap gap-2">
                      {searchSuggestions.slice(0, 6).map((suggestion, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            setSearchQuery(suggestion);
                            // Auto-submit after a short delay
                            setTimeout(() => {
                              handleSearch({ preventDefault: () => {} });
                            }, 100);
                          }}
                          className="px-3 py-1 text-sm bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-900 rounded-full transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-950 text-white py-3 px-6 rounded-lg hover:bg-blue-800 transition-colors font-medium"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={toggleSearch}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>

              {/* Keyboard shortcuts hint */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  Press <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">/</kbd> to search, <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Esc</kbd> to close
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-[#fffaf5] border-t border-blue-950 px-6 py-4 space-y-4 text-blue-950 font-medium text-sm uppercase"
          >
            <Link href="/" className="block hover:underline">Home</Link>
            <Link href="#" className="block hover:underline">Categories</Link>
            <Link href="/aboutus" className="block hover:underline">About</Link>
            <Link href="#" className="block hover:underline">Blog</Link>
            <Link href="/contact" className="block hover:underline">Contact</Link>
            <Link href="/login" className="block hover:underline">Login</Link>
            
             
            <div className="flex gap-6 mt-4 text-xl">
              <FiShoppingCart />
              <Link href="/login">
                <FiUser />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
