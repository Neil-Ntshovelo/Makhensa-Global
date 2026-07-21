import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsCard from "@/components/common/NewsCard";
import { news } from "@/data/mockData";
import Button from "@/components/ui/Button";
import { Search, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const NewsPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-8">
          <SectionHeading 
            title="News & Circulars" 
            subtitle="The latest updates, official announcements, and educational bulletins from AMESA Limpopo."
            className="mb-0"
          />
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <input 
              type="text" 
              placeholder="Search announcements..." 
              className="w-full pl-14 pr-6 py-5 bg-white rounded-2xl shadow-sm border border-slate-100 focus:border-primary outline-none transition-all placeholder:text-slate-300 font-medium"
            />
          </div>
        </div>

        {/* Featured Post Placeholder */}
        <div className="mb-20 group cursor-pointer">
          <div className="bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col lg:flex-row">
            <div className="lg:w-1/2 h-80 lg:h-auto relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1758685848270-16e64139fe0c" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
                alt="Featured"
              />
              <div className="absolute top-8 left-8 bg-primary text-white font-black text-[10px] uppercase tracking-[0.3em] px-4 py-2 rounded-lg">
                Featured Notice
              </div>
            </div>
            <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <div className="flex items-center text-slate-400 text-xs font-black uppercase tracking-widest mb-6">
                <Calendar size={14} className="mr-2" />
                <span>July 15, 2026</span>
                <span className="mx-4 w-1 h-1 bg-slate-200 rounded-full" />
                <span>Provincial Office</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-poppins font-bold text-slate-900 mb-8 leading-tight group-hover:text-primary transition-colors">
                2026 Provincial Executive Election Results Released
              </h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">
                The results of the biennial provincial executive committee elections held during the last regional seminar have been finalized and verified...
              </p>
              <button className="inline-flex items-center text-primary font-black uppercase tracking-widest text-xs group-hover:gap-4 transition-all">
                Full Article <ChevronRight className="ml-2" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {news.map(item => (
            <NewsCard key={item.id} news={item} />
          ))}
          {/* Extended listing via duplicates for visual perfection */}
          {news.map((item, idx) => (
            <NewsCard key={`dup-${item.id}-${idx}`} news={item} />
          ))}
        </div>

        {/* Advanced Pagination */}
        <div className="flex items-center justify-between pt-12 border-t border-slate-200">
          <button className="flex items-center text-slate-400 font-bold hover:text-primary transition-colors disabled:opacity-30" disabled>
            <ChevronLeft size={20} className="mr-2" />
            <span className="hidden sm:inline uppercase tracking-widest text-xs">Previous</span>
          </button>
          
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map(num => (
              <button 
                key={num} 
                className={cn(
                  "w-12 h-12 rounded-xl font-black text-sm transition-all",
                  num === 1 ? "bg-primary text-white shadow-xl shadow-primary/20" : "bg-white text-slate-400 border border-slate-100 hover:border-primary hover:text-primary"
                )}
              >
                {num}
              </button>
            ))}
          </div>

          <button className="flex items-center text-slate-400 font-bold hover:text-primary transition-colors">
            <span className="hidden sm:inline uppercase tracking-widest text-xs">Next Page</span>
            <ChevronRight size={20} className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
