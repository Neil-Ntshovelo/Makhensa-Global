"use client";

import React, { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ResourceCard from "@/components/common/ResourceCard";
import { resources } from "@/data/mockData";
import { Search, Filter, Database, BookOpen, GraduationCap, FileCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { name: "All", icon: <Database size={18} /> },
  { name: "Teacher Resources", icon: <BookOpen size={18} /> },
  { name: "Learner Resources", icon: <GraduationCap size={18} /> },
  { name: "Past Papers", icon: <FileCheck size={18} /> },
  { name: "Circulars", icon: <Search size={18} /> },
  { name: "Curriculum Documents", icon: <Filter size={18} /> }
];

const ResourcesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredResources = resources.filter(res => {
    const matchesCategory = activeCategory === "All" || res.category === activeCategory;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Educational Archives" 
          subtitle="A comprehensive collection of high-quality teaching guides, learner materials, and official curriculum policy documents."
          centered
        />

        {/* Filter & Search Dashboard */}
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 mb-20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-4 space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-1">Search Resources</label>
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="e.g. Grade 12 Geometry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:bg-white focus:text-slate-900 focus:border-primary outline-none transition-all text-white placeholder:text-slate-600 font-medium"
                />
              </div>
            </div>
            
            <div className="lg:col-span-8 space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-1">Filter by Category</label>
              <div className="flex flex-wrap gap-3">
                {categories.map(cat => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={cn(
                      "flex items-center px-6 py-4 rounded-2xl text-sm font-bold transition-all border uppercase tracking-wider",
                      activeCategory === cat.name 
                      ? "bg-secondary text-slate-900 border-secondary shadow-xl shadow-secondary/10" 
                      : "bg-white/5 text-slate-400 border-white/10 hover:border-white/30 hover:text-white"
                    )}
                  >
                    <span className="mr-3">{cat.icon}</span>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-10 px-4">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
            Showing <span className="text-primary">{filteredResources.length}</span> Results
          </p>
          <div className="h-px bg-slate-100 flex-grow mx-8" />
        </div>

        {/* Grid Container */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredResources.map(resource => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <Database className="mx-auto text-slate-200 mb-6" size={64} />
            <h4 className="text-xl font-poppins font-bold text-slate-400">No resources matched your search</h4>
            <button 
              onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
              className="mt-6 text-primary font-black uppercase tracking-widest text-xs hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Support Section */}
        <div className="mt-32 p-12 md:p-20 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-3xl font-poppins font-bold text-slate-900 mb-6 tracking-tight italic">&quot;Sharing knowledge is the key to mathematical progress.&quot;</h3>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              Have you developed a high-quality lesson plan or teaching guide? AMESA Limpopo encourages educators to share 
              their resources with the wider provincial community.
            </p>
          </div>
          <button className="bg-primary text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-primary-dark transition-all shadow-2xl shadow-primary/20 whitespace-nowrap">
            Contribute Resource
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
