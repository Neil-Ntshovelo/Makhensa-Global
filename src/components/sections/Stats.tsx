"use client";

import React from "react";
import CountUp from "react-countup";
import { stats } from "@/data/mockData";
import SectionHeading from "@/components/ui/SectionHeading";

const Stats = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));
            const suffix = stat.value.replace(/[0-9]/g, '');
            
            return (
              <div 
                key={index} 
                className="p-8 rounded-2xl bg-background border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl font-poppins font-bold text-primary mb-2">
                  <CountUp 
                    end={numericValue} 
                    duration={2.5} 
                    suffix={suffix} 
                    enableScrollSpy 
                    scrollSpyOnce 
                  />
                </div>
                <div className="text-sm font-medium text-text-light uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
