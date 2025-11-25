'use client';
import React from 'react';
import Navbar from '../../components/Navbaar';
import Footer from '../../components/Footer';
import { FaShieldAlt, FaEye, FaLock, FaUserShield } from 'react-icons/fa';

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar border="false"/>
      <div className="bg-[#fffaf5] text-gray-800 pt-12">
   
        {/* Hero Section */}
        <div className="relative h-[300px] max-w-5xl mx-auto bg-blue-950 text-white flex items-center justify-center rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r "></div>
          <div className="relative z-10 text-center">
            <FaShieldAlt className="text-6xl mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
            <p className="text-lg mt-2 opacity-90">Your privacy matters to us</p>
          </div>
        </div>

        {/* Privacy Policy Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          
          {/* Last Updated */}
          <div className="bg-[#fff0e1] p-6 rounded-2xl mb-8">
            <p className="text-sm text-blue-950">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4 flex items-center gap-3">
              <FaUserShield className="text-blue-950" />
              Introduction
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Welcome to our pet products store. We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, make purchases, or interact with our services.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4 flex items-center gap-3">
              <FaEye className="text-blue-950" />
              Information We Collect
            </h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Personal Information</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Name and contact information (email, phone, address)</li>
                  <li>• Payment information and billing details</li>
                  <li>• Account credentials and preferences</li>
                  <li>• Pet information and preferences</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Automatically Collected Information</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Device information and IP addresses</li>
                  <li>• Browser type and version</li>
                  <li>• Pages visited and time spent</li>
                  <li>• Cookies and similar technologies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Your Information */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">How We Use Your Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Primary Uses</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Process and fulfill your orders</li>
                  <li>• Provide customer support</li>
                  <li>• Send order confirmations and updates</li>
                  <li>• Personalize your shopping experience</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Additional Uses</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Improve our website and services</li>
                  <li>• Send marketing communications (with consent)</li>
                  <li>• Prevent fraud and ensure security</li>
                  <li>• Comply with legal obligations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Information Sharing */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">Information Sharing</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-gray-600 mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• <strong>Service Providers:</strong> With trusted partners who help us operate our business</li>
                <li>• <strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li>• <strong>Business Transfers:</strong> In connection with a merger or acquisition</li>
                <li>• <strong>With Your Consent:</strong> When you explicitly authorize us to do so</li>
              </ul>
            </div>
          </div>

          {/* Data Security */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4 flex items-center gap-3">
              <FaLock className="text-blue-950" />
              Data Security
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl">
              <p className="text-gray-700 leading-relaxed mb-4">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-blue-950 mb-2">Technical Security</h4>
                  <ul className="text-gray-600 space-y-1 text-sm">
                    <li>• SSL encryption for data transmission</li>
                    <li>• Secure payment processing</li>
                    <li>• Regular security audits</li>
                    <li>• Firewall protection</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-950 mb-2">Organizational Security</h4>
                  <ul className="text-gray-600 space-y-1 text-sm">
                    <li>• Limited access to personal data</li>
                    <li>• Employee training on data protection</li>
                    <li>• Regular policy reviews</li>
                    <li>• Incident response procedures</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Your Rights */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-950 mb-4">Your Privacy Rights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-blue-950 mb-3">Access & Control</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Access your personal information</li>
                  <li>• Update or correct your data</li>
                  <li>• Request deletion of your data</li>
                  <li>• Opt-out of marketing communications</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Additional Rights</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Data portability</li>
                  <li>• Restrict processing</li>
                  <li>• Object to processing</li>
                  <li>• Lodge complaints with authorities</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Cookies */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-gray-600 mb-4">
                We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie settings through your browser preferences.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-800 mb-2">Essential</h4>
                  <p className="text-sm text-gray-600">Required for website functionality</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-800 mb-2">Analytics</h4>
                  <p className="text-sm text-gray-600">Help us improve our services</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-800 mb-2">Marketing</h4>
                  <p className="text-sm text-gray-600">Personalize your experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-8 rounded-2xl">
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> privacy@petsproducts.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> 123 Pet Street, Animal City, AC 12345</p>
              </div>
            </div>
          </div>

          {/* Changes to Policy */}
          <div className="bg-blue-50 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Changes to This Policy</h2>
            <p className="text-gray-600">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this Privacy Policy periodically.
            </p>
          </div>
        </div>
      </div>  
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
