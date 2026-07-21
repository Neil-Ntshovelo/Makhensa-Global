"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";
import { Plus, Trash2, Search, Image as ImageIcon, ExternalLink } from "lucide-react";

// Mock Gallery Data
const mockGallery = [
  { id: 1, url: "https://images.pexels.com/photos/5212347/pexels-photo-5212347.jpeg", title: "Provincial Workshop 2026", date: "2026-05-15" },
  { id: 2, url: "https://images.pexels.com/photos/5212341/pexels-photo-5212341.jpeg", title: "Olympiad Prize Giving", date: "2026-06-02" },
  { id: 3, url: "https://images.pexels.com/photos/8617870/pexels-photo-8617870.jpeg", title: "Regional Seminar", date: "2026-04-20" },
  { id: 4, url: "https://images.pexels.com/photos/6256066/pexels-photo-6256066.jpeg", title: "Teacher Training", date: "2026-03-10" },
  { id: 5, url: "https://images.pexels.com/photos/5212353/pexels-photo-5212353.jpeg", title: "Annual Conference", date: "2026-01-25" },
  { id: 6, url: "https://images.pexels.com/photos/5212338/pexels-photo-5212338.jpeg", title: "District Meeting", date: "2025-12-15" },
];

const GalleryManagement = () => {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">Gallery Media</h1>
          <p className="text-slate-500 font-medium">Curate visual echoes of provincial events and milestones.</p>
        </div>
        <Button className="h-14 px-8 rounded-2xl">
          <Plus size={20} className="mr-2" />
          Upload New Images
        </Button>
      </div>

      {/* Grid of Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {mockGallery.map((item) => (
          <div key={item.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 group hover:shadow-xl transition-all duration-500">
            <div className="relative aspect-square overflow-hidden">
              <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[5s]" />
              <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                  <ExternalLink size={20} />
                </button>
                <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
            <div className="p-6">
              <p className="font-bold text-slate-900 text-sm mb-1 truncate">{item.title}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.date}</p>
            </div>
          </div>
        ))}
        
        {/* Upload Placeholder */}
        <button className="border-2 border-dashed border-slate-200 rounded-[2rem] aspect-square flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all group">
          <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
            <Plus size={32} />
          </div>
          <span className="font-bold text-sm">Add More Media</span>
        </button>
      </div>
    </div>
  );
};

export default GalleryManagement;
