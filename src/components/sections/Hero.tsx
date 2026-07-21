"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import Button from "@/components/ui/Button";
import heroImage from "@/assets/Hero.jpeg"; 


const Hero = () => {
  return (
    <section className="relative h-screen min-h-[750px] flex items-center overflow-hidden pt-20 lg:pt-10 ">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={heroImage}
          alt="AMESA Limpopo Hero Background"
          fill
          priority
          className="object-cover transition-transform duration-[10s] hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-white/5 opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8">
              <Sparkles size={16} className="text-primary" />
              <span className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white">
                Empowering Mathematics Education
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-5xl font-poppins font-bold text-white leading-[1.1] mb-8 tracking-tight">
              Inspiring <span className="text-primary">Excellence</span> In
              Limpopo Schools
            </h1>

            <p className="text-sm md:text-base text-white/80 font-inter mb-12 leading-relaxed max-w-2xl font-medium">
              AMESA Limpopo promotes professional development, research, and
              high-impact programmes to transform the teaching and learning of
              mathematics across our province.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link href="/events">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-16 px-10 rounded-xl shadow-2xl shadow-primary/40 group"
                >
                  Explore Events
                  <ArrowRight
                    size={20}
                    className="ml-3 group-hover:translate-x-1 transition-transform"
                  />
                </Button>
              </Link>

              <Link href="/membership">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-16 px-10 rounded-xl border-white/30 text-white hover:bg-white hover:text-slate-900 shadow-xl"
                >
                  Become a Member
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -z-10 animate-pulse delay-700"></div>
    </section>
  );
};

export default Hero;