import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import MainPage from "./MainPage";
import Services from "./Services";
import Impact from "./Impact";
import Partners from "./Partners";
import CurrentOpportunities from "./CurrentOpportunities";
import CurrentJobs from "./CurrentJobs";

const FirstPage = () => {
  return (
    <div className="bg-white selection:bg-[#002147] selection:text-white">
      {/* HERO SECTION - Institutional Asymmetric Layout */}
      <section className="relative min-h-[80vh] md:min-h-[90vh] flex flex-col md:flex-row overflow-hidden border-b border-[#E5E4E2]">

        {/* Left Vertical Rail - Branding/Institutional Label */}
        <div className="hidden lg:flex w-[64px] border-r border-[#E5E4E2] items-center justify-center shrink-0">
          <span className="rotate-[-90deg] whitespace-nowrap text-[11px] tracking-[0.4em] uppercase font-bold text-gray-400 select-none">
            Institutional Excellence • Since 2014
          </span>
        </div>

        {/* Center Main Content Area */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-20 py-12 sm:py-16 md:py-24 z-10 bg-white">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[100px] font-serif text-[#002147] leading-[0.95] tracking-tight mb-8">
              Architecting <br />
              <span className="italic font-normal">Digital</span> Leadership.
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-[#343434] max-w-lg font-sans leading-relaxed mb-12">
              Empowering the next generation of global leaders through rigorous training, 
              industry-aligned curricula, and innovative enterprise solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services-items"
                className="px-12 py-5 bg-[#002147] text-white text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#002147]/90 transition-all duration-300 shadow-sm"
              >
                Explore Curricula
              </Link>
              <Link
                to="/contact"
                className="px-12 py-5 border border-[#002147] text-[#002147] text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#002147] hover:text-white transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Flush Image Column */}
        <div className="w-full md:w-[40%] h-[350px] md:h-auto relative shrink-0">
          <img
            src="https://images.unsplash.com/photo-1594025598468-f2ac06104cb6?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Institutional Architecture"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 brightness-110"
          />
          {/* Subtle overlay to soften the image edges on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-white md:hidden h-24 bottom-0"></div>
        </div>
      </section>

      {/* INSTITUTIONAL PROOF BAND */}
      <div className="bg-[#F4F0EC] border-b border-[#E5E4E2] py-8">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-400 mb-6 text-center lg:text-left">
            Executive Partner to Global Leaders
          </p>
          <Partners />
        </div>
      </div>

      {/* CONTENT FLOW */}
      <main className="font-sans divide-y divide-[#E5E4E2]">
        <section className="py-24 max-w-7xl mx-auto px-6">
          <MainPage />
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <Services />
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6 bg-[#F4F0EC]/30">
          <CurrentOpportunities />
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <CurrentJobs />
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <Impact />
        </section>
      </main>
    </div>
  );
};

export default FirstPage;
