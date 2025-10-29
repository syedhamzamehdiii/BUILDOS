import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Navigation links
  const navItems = [
    { name: 'Features', href: '#' },
    { name: 'How It Works', href: '#' },
    { name: 'Testimonials', href: '#' },
  ];

  return (
    // Navbar ka background color dark blue/indigo hai
    <nav className="bg-[#0F172A] text-white shadow-lg sticky top-0 border-b border-gray-400 py-4">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo Section - 'B' icon and 'BuildOS' text */}
          <div className="flex items-center">
            {/* 'B' icon (White border, blue fill for contrast, though image only shows white text) */}
            <span className="bg-[#2563EB] border border-white p-1 rounded-sm text-lg font-bold mr-2">
              B
            </span>
            {/* Logo Text */}
            <span className="text-xl font-bold">
              BuildOS
            </span>
          </div>

          {/* Desktop Navigation Links and Buttons */}
          <div className="flex items-center space-x-6">
            {/* Navigation Links */}
            <div className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-gray-300 transition-colors duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Buttons Section */}
            <div className="flex items-center space-x-3">
              {/* Sign In Button */}
              <Link to="/login">
                <button
                  // Image mein is button ka text 'Sign In' hai
                  className="text-white hover:text-gray-300 font-medium px-3 py-1.5 rounded-md transition-colors duration-200"
                >
                  Sign In
                </button>
              </Link>

              {/* Get Started Button (Highlighted) */}
              <Link to="/signup">
                <button
                  // Image mein is button ka background blue hai
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium px-4 py-2 rounded-md shadow-md transition-all duration-200"
                >
                  Get Started
                </button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button (Agar aap mobile support add karna chahte hain) */}
          {/* <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div> */}
        </div>
      </div>

      {/* Mobile Menu Items (Agar aap mobile support add karna chahte hain) */}
      {/* <div className="md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700"
            >
              {item.name}
            </a>
          ))}
          <button className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">
            Sign In
          </button>
          <button className="block w-full text-left px-4 py-3 rounded-md text-base font-medium bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
            Get Started
          </button>
        </div>
      </div> */}
    </nav>
  );
};

export default Navbar;