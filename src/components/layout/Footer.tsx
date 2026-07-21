import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logoImage.png";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center overflow-hidden p-1 shadow-2xl">
                <Image 
                  src={logo} 
                  alt="AMESA Logo" 
                  width={40} 
                  height={40}
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-poppins font-black text-primary tracking-tighter uppercase">AMESA LIMPOPO</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Empowering Mathematics Education across Limpopo. Promoting excellence through professional development, 
              competitions, and research. Dedicated to supporting both educators and learners.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors" aria-label="Youtube"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="text-slate-400 hover:text-white transition-all hover:pl-1">About AMESA</Link></li>
              <li><Link href="/events" className="text-slate-400 hover:text-white transition-all hover:pl-1">Upcoming Events</Link></li>
              <li><Link href="/resources" className="text-slate-400 hover:text-white transition-all hover:pl-1">Teacher Resources</Link></li>
              <li><Link href="/membership" className="text-slate-400 hover:text-white transition-all hover:pl-1">Membership</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white transition-all hover:pl-1">Contact Us</Link></li>
              <li><Link href="/achievements" className="text-slate-400 hover:text-white transition-all hover:pl-1">Our Achievements</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-8">Useful Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="https://www.amesa.org.za" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-all hover:pl-1">AMESA National</a></li>
              <li><Link href="/conferences" className="text-slate-400 hover:text-white transition-all hover:pl-1">Annual Conferences</Link></li>
              <li><Link href="/faq" className="text-slate-400 hover:text-white transition-all hover:pl-1">Frequently Asked Questions</Link></li>
              <li><Link href="/downloads" className="text-slate-400 hover:text-white transition-all hover:pl-1">Downloads</Link></li>
              <li><a href="https://www.ul.ac.za" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-all hover:pl-1">University of Limpopo</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-8">Contact Us</h4>
            <ul className="space-y-6 text-sm text-slate-400">
              <li className="flex items-start">
                <MapPin size={20} className="mr-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Polokwane Central, Limpopo Province, South Africa</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-4 text-primary flex-shrink-0" />
                <span>+27 (0) 15 123 4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-4 text-primary flex-shrink-0" />
                <span className="break-all">info@amesalimpopo.org.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} AMESA Limpopo. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
