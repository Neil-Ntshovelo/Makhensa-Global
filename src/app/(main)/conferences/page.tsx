import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Calendar, Users, Mic, Download, ExternalLink, MapPin } from "lucide-react";

const ConferencePage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Provincial Conferences" 
          subtitle="The hallmark event for AMESA Limpopo, bringing together the brightest minds in mathematics education."
          centered
        />

        {/* Current/Next Conference */}
        <section className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden mb-32 border border-slate-100">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-5/12 relative h-80 lg:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1758270703928-6a8597669abc" 
                alt="Conference Venue" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-8 left-8 bg-secondary text-slate-900 font-bold px-6 py-3 rounded-2xl shadow-lg transform -rotate-2">
                COMING SOON
              </div>
            </div>
            <div className="lg:w-7/12 p-10 md:p-16 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-6 mb-8">
                <div className="flex items-center text-primary font-bold text-sm uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-full">
                  <Calendar size={18} className="mr-3" />
                  <span>Sept 10-12, 2026</span>
                </div>
                <div className="flex items-center text-secondary-dark font-bold text-sm uppercase tracking-widest bg-secondary/10 px-4 py-2 rounded-full">
                  <MapPin size={18} className="mr-3" />
                  <span>Polokwane, LP</span>
                </div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-poppins font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight">
                28th Annual Limpopo <br/>Mathematics Conference
              </h2>
              
              <p className="text-slate-600 text-lg mb-12 leading-relaxed font-medium">
                Theme: <span className="text-slate-900 italic">&quot;Innovating Pedagogy: Navigating the Future of Mathematics in a Digital Age.&quot;</span> 
                Join us for an immersive 3-day experience featuring plenary sessions, panel discussions, and over 40 interactive workshops.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 border-y border-slate-50 py-10">
                <div className="flex items-start">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mr-5 flex-shrink-0">
                    <Mic size={24} />
                  </div>
                  <div>
                    <p className="font-poppins font-bold text-slate-900 text-lg mb-1">Keynote Speakers</p>
                    <p className="text-slate-500 text-sm font-medium">5 Global Experts & Thought Leaders</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mr-5 flex-shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="font-poppins font-bold text-slate-900 text-lg mb-1">Peer Learning</p>
                    <p className="text-slate-500 text-sm font-medium">Connect with 400+ Fellow Educators</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Button variant="primary" size="lg" className="rounded-2xl h-16 px-10 text-lg font-bold shadow-xl shadow-primary/20">
                  Register Delegate
                </Button>
                <Button variant="outline" size="lg" className="rounded-2xl h-16 px-10 text-lg font-bold border-slate-200">
                  <Download size={20} className="mr-3" />
                  Full Programme
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Previous Archives */}
        <section>
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-3xl font-poppins font-bold text-slate-900">Historical Archives</h3>
            <div className="h-px bg-slate-200 flex-grow mx-12 hidden md:block" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[2025, 2024, 2023].map((year) => (
              <div key={year} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-[4rem] -z-10 group-hover:bg-primary/5 transition-colors" />
                <div className="text-primary font-poppins font-bold text-2xl mb-4">Conference {year}</div>
                <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">
                  Review the summary reports, downloadable presentations, and photo memories from our {year} provincial assembly.
                </p>
                <div className="flex justify-between items-center pt-8 border-t border-slate-50">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Resources</span>
                  <div className="flex space-x-3">
                    <button title="Download Docs" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm">
                      <Download size={16} />
                    </button>
                    <button title="View Gallery" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-secondary hover:text-slate-900 transition-all shadow-sm">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ConferencePage;
