'use client';
import React from 'react';
import Navbar from '../../components/Navbaar';
import Footer from '../../components/Footer';
import { FaGavel, FaClipboardList, FaRegHandshake } from 'react-icons/fa';

export default function TermsAndConditions() {
  return (
    <>
      <Navbar border="false" />
      <div className="bg-[#fffaf5] text-gray-800 pt-12">

        {/* Hero Section */}
        <div className="relative h-[300px] max-w-5xl mx-auto text-white flex items-center justify-center rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-700 opacity-90 z-10"></div>
          <div className="relative z-20 text-center">
            <FaGavel className="text-6xl mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold">Terms & Conditions</h1>
            <p className="text-lg mt-2 opacity-90">Please read our terms carefully before using our services</p>
          </div>
        </div>

        {/* Terms Content */}
        <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
          {/* Last Updated */}
          <div className="bg-blue-50 p-6 rounded-2xl">
            <p className="text-sm text-blue-700">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* Introduction */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <FaClipboardList className="text-blue-600" />
              Introduction
            </h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms & Conditions ("Terms") govern your use of our website and services. By accessing or using our platform, you agree to comply with these terms.
            </p>
          </section>

          {/* Use of Website */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Use of Website</h2>
            <p className="text-gray-600 leading-relaxed mb-2">
              You agree to use the website in accordance with all applicable laws and not for any unlawful purpose.
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Do not attempt to gain unauthorized access to any part of the site.</li>
              <li>Do not distribute harmful content or interfere with site operation.</li>
              <li>You are responsible for maintaining the confidentiality of your account.</li>
            </ul>
          </section>

          {/* Orders and Payments */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Orders and Payments</h2>
            <p className="text-gray-600">
              All purchases made through our website are subject to product availability and confirmation of the order price. We reserve the right to refuse any order.
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Intellectual Property</h2>
            <p className="text-gray-600">
              All content on this website, including images, text, and branding, is the intellectual property of the company and is protected by copyright laws.
            </p>
          </section>

          {/* Liability Disclaimer */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">4. Limitation of Liability</h2>
            <p className="text-gray-600">
              We are not liable for any indirect, incidental, or consequential damages resulting from your use of the website or products.
            </p>
          </section>

          {/* Termination Clause */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Termination</h2>
            <p className="text-gray-600">
              We may terminate or suspend your access to the website at our discretion, without notice, if we believe you have violated these Terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">6. Governing Law</h2>
            <p className="text-gray-600">
              These Terms are governed by the laws of your local jurisdiction, without regard to its conflict of law principles.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-orange-50 to-yellow-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FaRegHandshake className="text-yellow-600" />
              Contact Us
            </h2>
            <p className="text-gray-700 mb-2">
              If you have any questions about these Terms & Conditions, feel free to contact us:
            </p>
            <ul className="text-gray-700">
              <li><strong>Email:</strong> support@petsproducts.com</li>
              <li><strong>Phone:</strong> +1 (555) 123-4567</li>
              <li><strong>Address:</strong> 123 Pet Street, Animal City, AC 12345</li>
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
