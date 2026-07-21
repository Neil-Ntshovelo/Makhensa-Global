"use client";

import React, { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import EventCard from "@/components/common/EventCard";
import { events } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { CalendarRange, Sparkles, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const EventsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"Upcoming" | "Past">("Upcoming");

  const filteredEvents = events.filter(e => e.type === activeTab);

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-16 bg-primary/5 rounded-3xl flex items-center justify-center text-primary mb-8 animate-pulse">
            <CalendarRange size={32} />
          </div>
          <SectionHeading 
            title="Provincial Calendar" 
            subtitle="Explore our comprehensive schedule of conferences, regional seminars, and certified workshops."
            centered
            className="mb-0"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-20">
          <div className="inline-flex p-2 bg-slate-50 rounded-3xl border border-slate-100 shadow-inner">
            {(["Upcoming", "Past"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-300",
                  activeTab === tab 
                    ? "bg-white text-primary shadow-xl shadow-slate-200 border border-slate-100" 
                    : "text-slate-400 hover:text-slate-900"
                )}
              >
                {tab} Events
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid with Animation */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {filteredEvents.length > 0 ? (
              filteredEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              <div className="col-span-full text-center py-40 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                <Sparkles className="mx-auto text-slate-200 mb-6" size={64} />
                <h4 className="text-xl font-poppins font-bold text-slate-400">No {activeTab.toLowerCase()} events scheduled</h4>
                <p className="text-slate-400 text-sm mt-2">Check back later for updates to our provincial calendar.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <div className="mt-32 bg-slate-900 rounded-[3.5rem] p-12 md:p-24 text-center text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 group-hover:scale-110 transition-transform duration-[5s]" />
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 bg-secondary rounded-[2rem] flex items-center justify-center text-slate-900 mb-10 shadow-xl shadow-secondary/10 transform -rotate-6">
              <MessageSquare size={36} />
            </div>
            <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-8 tracking-tight max-w-3xl leading-tight">
              Empower Your Region. <br/>Host a Provincial Event.
            </h2>
            <p className="max-w-2xl mx-auto mb-14 text-slate-400 text-lg font-medium leading-relaxed">
              AMESA Limpopo partners with schools and district committees to bring high-quality mathematics workshops to every corner of our province.
            </p>
            <button className="bg-secondary text-slate-900 px-14 py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-white transition-all shadow-2xl shadow-secondary/20 active:scale-95">
              Initiate Partnership
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
