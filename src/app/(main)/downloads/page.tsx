import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ResourceCard from "@/components/common/ResourceCard";
import { resources } from "@/data/mockData";
import { CloudDownload, Filter, ArrowUpRight } from "lucide-react";

const categories = ["Circulars", "Registration Forms", "Conference Programmes", "Membership Forms", "Reports", "Certificates"];

const DownloadsPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <SectionHeading 
            title="Document Hub" 
            subtitle="Access the complete repository of official AMESA Limpopo documents, forms, and reports."
            className="mb-0"
          />
          <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
            <button className="flex items-center px-6 py-3 bg-white text-primary font-bold rounded-xl shadow-sm border border-slate-200 text-sm">
              <Filter size={18} className="mr-2" />
              Latest First
            </button>
            <button className="hidden sm:flex items-center px-6 py-3 text-slate-500 font-bold text-sm hover:text-primary transition-colors">
              Archives
              <ArrowUpRight size={16} className="ml-2 opacity-50" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-20">
          {categories.map((cat, idx) => {
            // Mock filtering: just show some resources for each category
            const catResources = resources.filter(r => r.category === cat || idx === 0);
            
            return (
              <section key={cat}>
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-secondary font-black text-xl shadow-xl shadow-slate-200">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-poppins font-bold text-slate-900 tracking-tight">
                    {cat}
                  </h3>
                  <div className="h-px bg-slate-100 flex-grow hidden md:block" />
                  <span className="text-xs font-black text-slate-300 uppercase tracking-[0.4em]">Section</span>
                </div>
                
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {catResources.slice(0, 4).map(res => (
                    <ResourceCard key={`${cat}-${res.id}`} resource={res} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-32 p-12 md:p-20 bg-slate-900 rounded-[3rem] text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-[5s]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <CloudDownload className="text-secondary mx-auto mb-8 animate-bounce" size={64} />
            <h4 className="text-3xl md:text-5xl font-poppins font-bold text-white mb-6 tracking-tight">Can't find a specific file?</h4>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 font-medium">
              Our digital archive goes back to 2010. If you require historical records or specific reports not listed here, 
              please contact our provincial secretary.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="bg-secondary text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-xl shadow-secondary/10">
                Request Archive Access
              </button>
              <button className="bg-white/10 text-white border border-white/20 backdrop-blur-md px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/20 transition-all">
                Provincial Library
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadsPage;
