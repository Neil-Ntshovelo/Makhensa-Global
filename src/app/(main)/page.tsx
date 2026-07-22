"use client";

import React from "react";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import EventCard from "@/components/common/EventCard";
import NewsCard from "@/components/common/NewsCard";
import ResourceCard from "@/components/common/ResourceCard";
import { events, news, resources, partners } from "@/data/mockData";
import Link from "next/link";
import { ArrowRight, Trophy, Camera, Sparkles, BookOpen, Star, Newspaper } from "lucide-react";
import { motion } from "framer-motion";
import WelcomeImage from "@/assets/WelcomeImage.jpeg";

export default function Home() {
  const upcomingEvents = events.filter(e => e.type === "Upcoming").slice(0, 2);
  const latestNews = news.slice(0, 3);
  const featuredResources = resources.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="bg-white">
      <Hero />
      
      {/* About Preview */}
      <section className="py-10 bg-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1 relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-x-red-500 border-y-blue-300">
                <img 
                  src={WelcomeImage.src} 
                  alt="AMESA Limpopo Community" 
                  className="w-full h-auto transition-transform duration-[10s] hover:scale-110" 
                  
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-secondary/10 rounded-full z-0 blur-3xl" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full z-0 blur-2xl" />
              
              <div className="absolute bottom-10 left-10 z-20 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white flex items-center space-x-4 max-w-xs">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-slate-700 shadow-lg">
                  <Star size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Our Mission</p>
                  <p className="text-slate-800 font-poppins font-bold text-sm leading-tight">Inspiring Innovation in Limpopo Classrooms</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1"
            >
              <div className="inline-flex items-center text-primary font-black text-xs uppercase tracking-[0.3em] mb-6">
                <div className="w-10 h-0.5 bg-primary mr-4" />
                Welcome to AMESA Limpopo
                <div className="w-10 h-0.5 bg-primary ml-4" />
              </div>
              
              <SectionHeading 
                title="Empowering the Future of South African Mathematics" 
                subtitle="AMESA Limpopo is the premier provincial chapter of the Association for Mathematics Education of South Africa."
                className="mb-8"
              />
              
              <p className="text-slate-500 text-md mb-10 leading-relaxed font-medium">
                We are a community of dedicated educators, researchers, and learners working together to transform 
                the quality of mathematics education across our province through collaboration and excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center text-primary">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Excellence</h4>
                    <p className="text-xs text-slate-500 font-medium">Global standards</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-slate-300 rounded-xl flex items-center justify-center text-primary">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Impact</h4>
                    <p className="text-xs text-slate-500 font-medium">Direct school support</p>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <Button size="lg" className="h-16 px-10 rounded-2xl group shadow-xl shadow-primary/10">
                  Our Complete Story
                  <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Stats />

      {/* Upcoming Events */}
      <section className="py-10 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <SectionHeading 
              title="Upcoming Programmes" 
              subtitle="Register for our certified workshops, seminars, and provincial conferences."
              className="mb-0"
            />
            <Link href="/events" className="group flex items-center bg-white px-8 py-4 rounded-2xl shadow-sm border border-slate-100 font-black text-xs uppercase tracking-widest text-primary hover:bg-primary hover:text-white transition-all">
              View Event Calendar <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {upcomingEvents.map(event => (
              <motion.div key={event.id} variants={itemVariants}>
                <EventCard event={event} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-20">
            <div className="w-16 h-16 bg-primary/5 rounded-3xl flex items-center justify-center text-primary mb-8">
              <Newspaper size={32} />
            </div>
            <SectionHeading 
              title="Recent Dispatches" 
              subtitle="Official announcements and the latest circulars from the provincial office."
              centered
              className="mb-0"
            />
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {latestNews.map(item => (
              <motion.div key={item.id} variants={itemVariants}>
                <NewsCard news={item} />
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-20 text-center">
            <Link href="/news">
              <Button variant="outline" size="lg" className="h-16 px-12 rounded-2xl font-bold border-slate-200">
                Provincial Newsroom
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Olympiads Section */}
      <section className="py-32 bg-secondary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 blur-[150px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-white/5 blur-[120px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-[2rem] mb-10 shadow-2xl shadow-primary/20 transform -rotate-3">
                <Trophy size={40} className="text-white" />
              </div>
              
              <h2 className="text-5xl md:text-6xl font-poppins font-bold mb-8 leading-tight tracking-tight">
                Mathematical <br/><span className="text-primary">Champions</span>
              </h2>
              
              <p className="text-slate-300 text-xl mb-12 leading-relaxed max-w-xl font-medium">
                We organize and support high-impact Mathematics Olympiads to nurture analytical thinking and problem-solving brilliance in Grades 4 to 12.
              </p>
              
              <div className="flex flex-wrap gap-4">
                {["Regional Olympiad", "SAMO", "SAMC"].map(btn => (
                  <Button key={btn} variant="outline" className="px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] h-12 border-white/20 text-white hover:bg-white hover:text-secondary">
                    {btn}
                  </Button>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 relative">
              <div className="space-y-6 pt-16">
                <motion.img 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  src="https://images.pexels.com/photos/5212341/pexels-photo-5212341.jpeg" 
                  alt="Olympiad Focus" 
                  className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover border-4 border-white/5 hover:border-primary/30 transition-all duration-500" 
                />
                <motion.img 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  src="https://images.pexels.com/photos/8617870/pexels-photo-8617870.jpeg" 
                  alt="Writing Math" 
                  className="rounded-3xl shadow-2xl w-full aspect-square object-cover border-4 border-white/5 hover:border-primary/30 transition-all duration-500" 
                />
              </div>
              <div className="space-y-6">
                <motion.img 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  src="https://images.pexels.com/photos/6256066/pexels-photo-6256066.jpeg" 
                  alt="Math Graphics" 
                  className="rounded-3xl shadow-2xl w-full aspect-square object-cover border-4 border-white/5 hover:border-primary/30 transition-all duration-500" 
                />
                <motion.img 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  src="https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg" 
                  alt="Teamwork" 
                  className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover border-4 border-white/5 hover:border-primary/30 transition-all duration-500" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <SectionHeading 
              title="Knowledge Hub" 
              subtitle="High-impact resources for educators and learners curated by experts."
              className="mb-0"
            />
            <Link href="/resources">
              <Button variant="outline" className="h-14 px-8 rounded-xl font-bold">Access All Archives</Button>
            </Link>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6"
          >
            {featuredResources.map(resource => (
              <motion.div key={resource.id} variants={itemVariants}>
                <ResourceCard resource={resource} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading 
            title="Visual Echoes" 
            subtitle="Capturing the energy of our provincial workshops and award ceremonies."
            centered
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "https://images.unsplash.com/photo-1758270703928-6a8597669abc",
              "https://images.unsplash.com/photo-1758270703928-6a8597669abc",
              "https://images.unsplash.com/photo-1758685733985-695e588224d5",
              "https://images.unsplash.com/photo-1758685848521-ff7e4d136384"
            ].map((img, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="rounded-3xl overflow-hidden shadow-xl aspect-square border-4 border-white"
              >
                <img src={img} alt={`Moment ${idx}`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/gallery" className="inline-flex items-center font-black text-xs uppercase tracking-[0.4em] text-slate-400 hover:text-primary transition-all group">
              <Camera className="mr-4 group-hover:rotate-12 transition-transform" size={20} />
              Explore Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-24 bg-white border-y border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-12">Provincial Ecosystem Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {partners.map((partner, idx) => (
              <div key={idx} className="h-10 w-auto flex items-center justify-center font-poppins font-black text-slate-900 text-xl italic tracking-tighter">
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3.5rem] p-12 md:p-24 text-center shadow-3xl shadow-primary/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-secondary/20 transition-all duration-1000" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-8 tracking-tight">Stay Synchronized</h2>
              <p className="text-white/70 text-lg mb-12 font-medium leading-relaxed">
                Join our provincial mailing list to receive verified circulars, curriculum updates, and registration deadlines.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Official Email Address" 
                  className="flex-grow px-8 py-6 rounded-2xl focus:outline-none text-slate-900 font-bold bg-white/10 text-white placeholder:text-white/30 border border-white/10 focus:bg-white transition-all shadow-inner"
                  required
                />
                <Button variant="secondary" className="h-18 px-12 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 active:scale-95 transition-all">
                  Subscribe
                </Button>
              </form>
              
              <p className="mt-8 text-[10px] text-white/30 font-black uppercase tracking-widest">Privacy guaranteed. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
