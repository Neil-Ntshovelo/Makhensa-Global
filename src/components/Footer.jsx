import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebook,
  FaWhatsapp,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-gray-400 font-sans">
      {/* TOP FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 lg:py-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
        {/* COMPANY BRANDING + LOGO */}
        <div className="space-y-10">
          <img
            src={logo}
            alt="Makhensa Global ICT Services Logo"
            className="w-44 object-contain grayscale brightness-0 invert opacity-90"
          />
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-white tracking-tight leading-tight">
              Makhensa Global <br /> <span className="italic font-normal opacity-80">ICT Services</span>
            </h2>
            <p className="text-sm leading-relaxed opacity-50 max-w-xs font-sans">
              Architecting the next generation of digital leadership through rigorous 
              curricula and strategic enterprise transformation.
            </p>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="pt-2">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-black text-white mb-10 opacity-40">
            Institutional
          </h3>
          <ul className="space-y-5 text-sm">
            <li>
              <Link to="/about" className="hover:text-white transition-colors duration-300 border-b border-transparent hover:border-white pb-1">
                The Institute
              </Link>
            </li>
            <li>
              <Link to="/programs" className="hover:text-white transition-colors duration-300 border-b border-transparent hover:border-white pb-1">
                Programs & Curricula
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="hover:text-white transition-colors duration-300 border-b border-transparent hover:border-white pb-1">
                Career Openings
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors duration-300 border-b border-transparent hover:border-white pb-1">
                Contact Office
              </Link>
            </li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="pt-2">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-black text-white mb-10 opacity-40">
            Capabilities
          </h3>
          <ul className="space-y-5 text-sm">
            <li className="hover:text-white transition-colors cursor-pointer w-fit">ICT Training</li>
            <li className="hover:text-white transition-colors cursor-pointer w-fit">Software Delivery</li>
            <li className="hover:text-white transition-colors cursor-pointer w-fit">Technical Strategy</li>
            <li className="hover:text-white transition-colors cursor-pointer w-fit">Enterprise Solutions</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="pt-2">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-black text-white mb-10 opacity-40">
            Headquarters
          </h3>
          <ul className="space-y-6 text-sm">
            <li className="flex items-start gap-4 group">
              <FaMapMarkerAlt className="mt-1 text-white/20 group-hover:text-white transition-colors" />
              <span className="opacity-80">South Africa</span>
            </li>
            <li className="flex items-start gap-4 group">
              <FaPhone className="mt-1 text-white/20 group-hover:text-white transition-colors" />
              <span className="opacity-80">010 023 4034</span>
            </li>
            <li className="flex items-start gap-4 group">
              <FaEnvelope className="mt-1 text-white/20 group-hover:text-white transition-colors" />
              <span className="opacity-80 break-all">admin@makhensaglobalictservice.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] tracking-[0.3em] uppercase font-bold opacity-30">
            © {new Date().getFullYear()} Makhensa Global ICT Services. Institutional Excellence.
          </p>

          <div className="flex space-x-10 text-lg">
            <a href="https://facebook.com" className="text-white/20 hover:text-white transition-all duration-300">
              <FaFacebook />
            </a>
            <a href="https://wa.me/0818331003" className="text-white/20 hover:text-white transition-all duration-300">
              <FaWhatsapp />
            </a>
            <a href="https://linkedin.com" className="text-white/20 hover:text-white transition-all duration-300">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
