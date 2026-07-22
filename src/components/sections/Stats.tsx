"use client";

import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { stats } from "@/data/mockData";

const Stats = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-primary/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Our Impact
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            Mathematics Education by the Numbers
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-300 md:text-lg">
            AMESA Limpopo continues to empower educators, support learners,
            and strengthen mathematics education across the province through
            impactful programmes and professional development.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const numericValue = parseInt(
              stat.value.replace(/[^0-9]/g, "")
            );

            const suffix = stat.value.replace(/[0-9]/g, "");

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="
                  group
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-primary/40
                  hover:bg-white/10
                  hover:shadow-2xl
                  hover:shadow-primary/10
                "
              >
                {/* Accent */}
                <div className="mb-6 h-1 w-12 rounded-full bg-primary transition-all duration-300 group-hover:w-20" />

                {/* Number */}
                <h3 className="text-5xl font-bold text-primary">
                  <CountUp
                    end={numericValue}
                    duration={2.5}
                    suffix={suffix}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </h3>

                {/* Label */}
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.15em] text-slate-300">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;