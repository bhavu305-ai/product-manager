import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBoxOpen, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`sticky top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-slate-900/85 backdrop-blur-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-b border-white/10 py-3' 
          : 'bg-slate-900 py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="group flex items-center space-x-3">
              <div className="bg-gradient-to-tr from-blue-600 to-cyan-400 p-2 rounded-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <FaBoxOpen className="text-white text-2xl" />
              </div>
              <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 tracking-tight">
                Product<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Manager</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-[15px] font-medium tracking-wide transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-blue-400' : 'text-slate-300 hover:text-white'
                } group`}
              >
                {link.name}
                <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-300 ease-out rounded-full ${
                  location.pathname === link.path ? 'w-full shadow-[0_0_12px_rgba(56,189,248,0.8)]' : 'w-0 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(56,189,248,0.5)]'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
             <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white focus:outline-none transition-all duration-200"
             >
                {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`md:hidden absolute left-0 w-full bg-slate-900/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden shadow-2xl ${
          isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-2">
          {navLinks.map((link) => (
             <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                  location.pathname === link.path 
                    ? 'bg-gradient-to-r from-blue-600/20 to-cyan-600/10 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white hover:translate-x-1'
                }`}
             >
                {link.name}
             </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
