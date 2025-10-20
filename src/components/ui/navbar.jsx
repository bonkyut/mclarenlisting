import React from 'react';
import PrimaryButton from './primarybutton';

const Navbar = ({ handleOrder }) => {
  return (
    <nav className="w-full flex justify-between items-center px-6 py-4 lg:px-20 xl:px-32 bg-gradient-to-r from-black via-gray-900 to-blue-900 shadow-lg sticky top-0 z-50 border-b border-blue-800">
      {/* Brand */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent tracking-wide drop-shadow-sm">
        Lambowww
      </h1>
      
      {/* Navigation Links */}
      <div className="space-x-8 hidden md:flex items-center">
        <a
          href="#features"
          className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
        >
          Features
        </a>
        <a
          href="#about"
          className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
        >
          About
        </a>
        <a
          href="#contact"
          className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
        >
          Contact
        </a>
      </div>

      {/* Button */}
      <PrimaryButton text="Get Started" onClick={handleOrder} />
    </nav>
  );
};

export default Navbar;
