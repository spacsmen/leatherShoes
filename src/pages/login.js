'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Inter, Poppins, Playfair_Display, Dancing_Script } from 'next/font/google';

// Font configurations
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const dancingScript = Dancing_Script({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-dancing',
  display: 'swap',
});


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryLoading, setRecoveryLoading] = useState(false);
  const [recoveryMessage, setRecoveryMessage] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@example.com' && password === '123456') {
      setMessage('Login successful!');
    } else {
      setMessage('Invalid email or password.');
    }
  };

  const handleRecoverySubmit = async (e) => {
    e.preventDefault();
    
    if (!recoveryEmail) {
      setRecoveryMessage({ type: 'error', text: 'Please enter your email address.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recoveryEmail)) {
      setRecoveryMessage({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
 
    setRecoveryLoading(true);
    setRecoveryMessage({ type: '', text: '' });

    try {
      // API call for password recovery
      const response = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: recoveryEmail }),
      });

      const data = await response.json();

      if (response.ok) {
        setRecoveryMessage({ 
          type: 'success', 
          text: 'Password reset link has been sent to your email address.' 
        });
        setRecoveryEmail('');
        // Close modal after 3 seconds
        setTimeout(() => {
          setShowRecoveryModal(false);
          setRecoveryMessage({ type: '', text: '' });
        }, 3000);
      } else {
        setRecoveryMessage({ 
          type: 'error', 
          text: data.message || 'Failed to send recovery email. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Recovery error:', error);
      setRecoveryMessage({ 
        type: 'error', 
        text: 'Network error. Please check your connection and try again.' 
      });
    } finally {
      setRecoveryLoading(false);
    }
  };

  const closeModal = () => {
    setShowRecoveryModal(false);
    setRecoveryEmail('');
    setRecoveryMessage({ type: '', text: '' });
  };

  return (
    <div className={`${inter.variable} ${poppins.variable} ${playfair.variable} ${dancingScript.variable} bg-purple-400 min-h-screen flex items-center justify-center p-4`}>
      <div className="flex max-w-8xl w-full h-[700px] bg-white shadow-2xl overflow-hidden rounded-2xl">
        {/* Left Section - Workstation Image */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-8 relative overflow-hidden  ">
          {/* Background Image */}
          <div className="relative w-full h-full sm-auto">
            <Image
              src="/images/Login.jpg"
              alt="Workstation"
              fill
              className="object-cover rounded-lg" 
              priority
            />
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="flex-1 flex items-center justify-center p-6 bg-white">
          <div className="w-full max-w-sm">
                         {/* Welcome Content */}
             <div className="relative z-10 max-w-sm text-blue-950 text-center mb-6">
               <h1 className="text-3xl font-bold mb-3 font-playfair">Welcome Back!</h1>
               <p className="text-blue-400 text-sm font-poppins">
                 Sign in to access your pet products dashboard and manage your account
               </p>
             </div>
            
            {/* Login Form */}
            <div className="bg-purple-600 rounded-xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 text-center">Login</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username Input */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    placeholder="Username"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border-0 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none transition-all duration-200 text-sm"
                    required
                  />
                </div>

                {/* Password Input */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border-0 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none transition-all duration-200 text-sm"
                    required
                  />
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={e => setRememberMe(e.target.checked)}
                      className="w-3 h-3 text-yellow-400 border-gray-300 rounded focus:ring-yellow-400"
                    />
                    <span className="ml-2 text-xs text-white">Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowRecoveryModal(true)}
                    className="text-xs text-white hover:text-yellow-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-white py-2 px-4 rounded-lg font-semibold hover:bg-yellow-500 transform hover:-translate-y-1 transition-all duration-200 shadow-lg hover:shadow-xl text-sm"
                >
                  LOGIN
                </button>
              </form>

              {message && (
                <div className={`mt-3 p-2 rounded-lg text-center text-xs ${
                  message.includes('successful') 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {message}
                </div>
              )}
            </div>

            {/* Sign Up Link */}
            <div className="text-center mt-4">
              <p className="text-gray-600 text-sm">
                New here?{' '}
                <Link href="/signup" className="text-purple-600 font-semibold hover:text-purple-700 hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
  
      {/* Password Recovery Modal */}
      {showRecoveryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Reset Password</h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="mb-6">
              <p className="text-gray-600 mb-4">
                Enter your email address and we'll send you a link to reset your password.
              </p>
              
              <form onSubmit={handleRecoverySubmit} className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={recoveryEmail}
                    onChange={e => setRecoveryEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    required
                    disabled={recoveryLoading}
                  />
                </div>

                {/* Recovery Message */}
                {recoveryMessage.text && (
                  <div className={`p-3 rounded-lg text-sm ${
                    recoveryMessage.type === 'success' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {recoveryMessage.text}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    disabled={recoveryLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={recoveryLoading}
                    className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {recoveryLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </div>
                    ) : (
                      'Send Reset Link'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
     
    </div>
  );
}