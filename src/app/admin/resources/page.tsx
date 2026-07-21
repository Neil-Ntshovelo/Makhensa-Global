"use client";

import React, { useState } from "react";
import AdminTable from "@/components/admin/AdminTable";
import Button from "@/components/ui/Button";
import { Plus, Edit2, Trash2, Search, Download, FileText, FileArchive } from "lucide-react";
import { resources as mockResources } from "@/data/mockData";

const ResourcesManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">Resource Archives</h1>
          <p className="text-slate-500 font-medium">Upload and manage educational materials for the provincial community.</p>
        </div>
        <Button className="h-14 px-8 rounded-2xl">
          <Plus size={20} className="mr-2" />
          Upload New Resource
        </Button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Files", value: "156", icon: <FileText size={20} /> },
          { label: "Downloads (Monthly)", value: "2,480", icon: <Download size={20} /> },
          { label: "Storage Used", value: "1.2 GB", icon: <FileArchive size={20} /> },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center space-x-6">
            <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
        <input 
          type="text" 
          placeholder="Search by title or category..." 
          className="w-full pl-12 pr-4 py-3 bg-white rounded-xl outline-none focus:bg-white border border-slate-200 focus:border-primary/20 transition-all text-sm font-medium shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Resources Table */}
      <AdminTable headers={["Resource Title", "Category", "Format", "Published", "Actions"]}>
        {mockResources.map((resource) => (
          <tr key={resource.id} className="group hover:bg-slate-50/50 transition-colors">
            <td className="px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-primary">
                  {resource.type === "PDF" ? <FileText size={20} /> : <FileArchive size={20} />}
                </div>
                <p className="font-bold text-slate-900 text-sm">{resource.title}</p>
              </div>
            </td>
            <td className="px-8 py-6">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-md">
                {resource.category}
              </span>
            </td>
            <td className="px-8 py-6">
              <p className="text-sm font-bold text-primary">{resource.type}</p>
            </td>
            <td className="px-8 py-6">
              <p className="text-sm text-slate-400 font-medium">{resource.date}</p>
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

export default ResourcesManagement;
