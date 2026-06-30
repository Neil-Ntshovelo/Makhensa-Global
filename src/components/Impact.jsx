import React, { useState } from 'react';
import CountUp from 'react-countup';
import ScrollTrigger from 'react-scroll-trigger';
import { motion } from 'framer-motion';

const Impact = () => {
  const [counterOn, setCounterOn] = useState(false);

  const metrics = [
    { label: "Years of Professional Excellence", value: 10, suffix: "+" },
    { label: "Enterprise Projects Delivered", value: 50, suffix: "+" },
    { label: "Global Corporate Partners", value: 100, suffix: "+" },
    { label: "National Reach & Recognition", value: 9, suffix: "" },
  ];

  return (
    <ScrollTrigger onEnter={() => setCounterOn(true)} onExit={() => setCounterOn(false)}>
      <section className="py-24">
        {/* Metric Spotlight Header */}
        <div className="mb-16">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-4">
            Institutional Impact
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#002147] leading-tight max-w-2xl">
            Measurable results in <span className="italic">technology</span> training and digital delivery.
          </h2>
        </div>

        {/* Swiss Grid Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 border-t border-[#E5E4E2] pt-16">
          {metrics.map((metric, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="flex flex-col items-center text-center"
            >
              <div className="text-6xl lg:text-7xl font-serif text-[#002147] mb-6 tracking-tighter">
                {counterOn ? (
                  <CountUp start={0} end={metric.value} duration={3} />
                ) : (
                  <span>0</span>
                )}
                <span className="text-2xl lg:text-3xl ml-1 font-sans font-normal text-gray-400">{metric.suffix}</span>
              </div>
              <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#343434] max-w-[160px] mx-auto leading-relaxed">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </ScrollTrigger>
  );
};

export default Impact;
