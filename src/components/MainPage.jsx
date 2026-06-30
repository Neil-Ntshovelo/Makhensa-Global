import React from 'react';
import { motion } from 'framer-motion';

const MainPage = () => {
  return (
    <section className="py-16 lg:py-24">
      {/* 2-Column Institutional Profile Layout */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        
        {/* Left Column: Authoritative Heading */}
        <div className="lg:w-1/3 shrink-0">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-6">
            Institutional Legacy
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#002147] leading-[1.1] tracking-tight">
            Advancing <br />
            <span className="italic font-normal">Digital</span> Literacy.
          </h2>
        </div>
        
        {/* Right Column: Refined Editorial Content */}
        <div className="lg:w-2/3 border-l-0 lg:border-l border-[#E5E4E2] pl-0 lg:pl-16">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-xl md:text-2xl text-[#343434] font-sans leading-relaxed mb-10">
              Makhensa Global ICT Services is dedicated to providing specialized technology 
              solutions tailored to elevate modern business operations through technical 
              rigor and strategic foresight.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h4 className="text-[11px] tracking-[0.2em] uppercase font-black text-[#002147]">
                  Our Approach
                </h4>
                <p className="text-[#343434] text-sm leading-relaxed opacity-80">
                  Our Data Science acceleration and diverse IT programs are designed to 
                  propel businesses to new heights by bridging the gap between legacy 
                  infrastructure and future innovation.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[11px] tracking-[0.2em] uppercase font-black text-[#002147]">
                  Customer Experience
                </h4>
                <p className="text-[#343434] text-sm leading-relaxed opacity-80">
                  We provide full-spectrum digital support services that ensure seamless 
                  transformation, focusing on measurable ROI and sustainable growth 
                  for our global partners.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default MainPage;
