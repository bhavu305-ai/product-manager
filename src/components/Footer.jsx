import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white border-t border-gray-700 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start md:order-2 space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
          </div>
          <div className="mt-8 md:mt-0 md:order-1 flex justify-center md:justify-start">
            <p className="text-center text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Product Manager Inc. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
