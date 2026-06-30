import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50">
      <a
        href="https://wa.me/0818331003"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp className="text-2xl sm:text-[28px]" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 whitespace-nowrap text-sm font-bold uppercase tracking-widest">
          Connect with us
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
