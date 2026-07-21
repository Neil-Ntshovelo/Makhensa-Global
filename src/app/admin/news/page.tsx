"use client";

import React, { useState } from "react";
import AdminTable from "@/components/admin/AdminTable";
import Button from "@/components/ui/Button";
import { Plus, Edit2, Trash2, Search, Newspaper } from "lucide-react";
import { news as mockNews } from "@/data/mockData";

const NewsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">Newsroom Management</h1>
          <p className="text-slate-500 font-medium">Publish official announcements and provincial circulars.</p>
        </div>
        <Button className="h-14 px-8 rounded-2xl">
          <Plus size={20} className="mr-2" />
          Write New Article
        </Button>
      </div>

      {/* Filter */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
        <input 
          type="text" 
          placeholder="Search articles..." 
          className="w-full pl-12 pr-4 py-3 bg-white rounded-xl outline-none focus:bg-white border border-slate-200 focus:border-primary/20 transition-all text-sm font-medium shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* News Table */}
      <AdminTable headers={["Article Header", "Publication Date", "Engagement", "Actions"]}>
        {mockNews.map((item) => (
          <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
            <td className="px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm line-clamp-1">{item.title}</p>
                  <p className="text-xs text-slate-400 font-medium line-clamp-1">{item.summary}</p>
                </div>
              </div>
            </td>
            <td className="px-8 py-6">
              <p className="text-sm font-bold text-slate-700">{item.date}</p>
            </td>
            <td className="px-8 py-6">
              <div className="flex items-center space-x-2 text-primary font-black text-[10px] uppercase tracking-widest">
                <Newspaper size={14} />
                <span>850 Views</span>
              </div>
            </td>
            <td className="px-8 py-6">
              <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <Edit2 size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
};

export default NewsManagement;
