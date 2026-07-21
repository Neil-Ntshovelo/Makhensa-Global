"use client";

import React, { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Camera, LayoutGrid, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Conference", "Workshop", "Olympiad", "Seminar", "Award Ceremony"];

const galleryItems = [
  { id: 1, category: "Conference", image: "https://images.unsplash.com/photo-1758270703928-6a8597669abc" },
  { id: 2, category: "Workshop", image: "https://images.unsplash.com/photo-1758270703928-6a8597669abc" },
  { id: 3, category: "Olympiad", image: "https://images.unsplash.com/photo-1758685733985-695e588224d5" },
  { id: 4, category: "Seminar", image: "https://images.unsplash.com/photo-1758685848521-ff7e4d136384" },
  { id: 5, category: "Award Ceremony", image: "https://images.pexels.com/photos/8617764/pexels-photo-8617764.jpeg" },
  { id: 6, category: "Conference", image: "https://images.pexels.com/photos/5212353/pexels-photo-5212353.jpeg" },
  { id: 7, category: "Workshop", image: "https://images.pexels.com/photos/8617766/pexels-photo-8617766.jpeg" },
  { id: 8, category: "Olympiad", image: "https://images.pexels.com/photos/5212341/pexels-photo-5212341.jpeg" },
];

const GalleryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(item => activeTab === "All" || item.category === activeTab);

  const openLightbox = (id: number) => setSelectedImage(id);
  const closeLightbox = () => setSelectedImage(null);

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Moments In Math" 
          subtitle="A visual chronicle of our educational journey, capturing the energy and excellence of our provincial events."
          centered
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "px-8 py-3 rounded-2xl text-sm font-bold transition-all duration-300 border uppercase tracking-widest",
                activeTab === cat 
                ? "bg-slate-900 text-white border-slate-900 shadow-2xl shadow-slate-300" 
                : "bg-white text-slate-500 border-slate-100 hover:border-primary hover:text-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="group relative h-80 overflow-hidden rounded-[2.5rem] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700"
              onClick={() => openLightbox(item.id)}
            >
              <img 
                src={item.image} 
                alt={item.category} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-125"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white mb-6 transform scale-50 group-hover:scale-100 transition-transform duration-500">
                  <Maximize2 size={24} />
                </div>
                <span className="bg-secondary text-slate-900 text-[10px] font-black px-3 py-1 rounded-full uppercase mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.category}
                </span>
                <h4 className="text-white font-poppins font-bold text-lg leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  AMESA Limpopo Event #{item.id}
                </h4>
              </div>

              {/* Tag indicator (visible always) */}
              <div className="absolute top-6 right-6 w-10 h-10 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-slate-400 group-hover:opacity-0 transition-opacity duration-300">
                <Camera size={18} />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Placeholder/Sim */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center p-4 md:p-20">
            <button 
              onClick={closeLightbox}
              className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors p-2"
            >
              <X size={40} />
            </button>
            
            <div className="relative max-w-6xl w-full h-full flex items-center justify-center">
              <img 
                src={galleryItems.find(i => i.id === selectedImage)?.image} 
                className="max-w-full max-h-full rounded-3xl shadow-2xl object-contain animate-in zoom-in-95 duration-500"
                alt="Large View"
              />
              
              {/* Nav Sim */}
              <button className="absolute left-0 top-1/2 -translate-x-12 hidden md:flex w-16 h-16 bg-white/5 rounded-full items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all">
                <ChevronLeft size={32} />
              </button>
              <button className="absolute right-0 top-1/2 translate-x-12 hidden md:flex w-16 h-16 bg-white/5 rounded-full items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all">
                <ChevronRight size={32} />
              </button>
            </div>
          </div>
        )}

        {/* Load More Sim */}
        <div className="mt-20 text-center">
          <button className="inline-flex items-center space-x-3 text-slate-400 font-bold hover:text-primary transition-colors group">
            <LayoutGrid size={20} className="group-hover:rotate-90 transition-transform duration-500" />
            <span className="uppercase tracking-[0.3em] text-xs">Load More Memories</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
