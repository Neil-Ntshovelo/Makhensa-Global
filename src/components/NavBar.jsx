import React, { useState, useRef, useEffect } from 'react';
import { NavLink as RouterNavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const NavLinks = () => {
  return (
    <>
      <RouterNavLink 
        to="/" 
        className={({ isActive }) => 
          `text-sm tracking-widest uppercase font-bold transition-colors duration-200 ${
            isActive ? 'text-[#002147] border-b-2 border-[#002147]' : 'text-[#343434] hover:text-[#002147]'
          }`
        }
      >
        Home
      </RouterNavLink>
      <RouterNavLink 
        to="/about" 
        className={({ isActive }) => 
          `text-sm tracking-widest uppercase font-bold transition-colors duration-200 ${
            isActive ? 'text-[#002147] border-b-2 border-[#002147]' : 'text-[#343434] hover:text-[#002147]'
          }`
        }
      >
        About
      </RouterNavLink>
      <RouterNavLink 
        to="/contact" 
        className={({ isActive }) => 
          `text-sm tracking-widest uppercase font-bold transition-colors duration-200 ${
            isActive ? 'text-[#002147] border-b-2 border-[#002147]' : 'text-[#343434] hover:text-[#002147]'
          }`
        }
      >
        Contact Us
      </RouterNavLink>
    </>
  );
}

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => {
      setIsOpen(prev => !prev);
  };

  useEffect(() => {
      const handleClickOutside = (event) => {
          if (menuRef.current && !menuRef.current.contains(event.target)) {
              setIsOpen(false);
          }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
          document.removeEventListener('mousedown', handleClickOutside);
      };
  }, []);

  return (
      <>
          <nav className="flex items-center">
              <div className="hidden space-x-12 md:flex items-center">
                  <NavLinks />
              </div>
              <div className="md:hidden ml-4">
                  <button 
                      onClick={toggleMenu} 
                      className="text-[#002147] focus:outline-none" 
                      aria-expanded={isOpen}
                      aria-label="Toggle menu"
                  >
                      {isOpen ? <X size={24} /> : <Menu size={24} />}
                  </button>
              </div>
          </nav>
          {isOpen && (
              <div 
                ref={menuRef} 
                className='absolute top-full left-0 w-full flex flex-col items-center md:hidden bg-white border-b border-[#E5E4E2] py-10 space-y-8 shadow-2xl z-50'
              >
                  <NavLinks />
              </div>
          )}
      </>
  );
};

const NavBar = () => {
  return (
    <header className="bg-white/95 backdrop-blur-md sticky top-0 z-[100] w-full border-b border-[#E5E4E2] py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        <Logo />
        <Nav />
      </div>
    </header>
  );
}

export default NavBar;
