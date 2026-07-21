"use client";

import React, { useState } from "react";
import AdminTable from "@/components/admin/AdminTable";
import Button from "@/components/ui/Button";
import { Plus, Edit2, Trash2, Search, Filter } from "lucide-react";
import { events as mockEvents } from "@/data/mockData";

const EventsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">Events Management</h1>
          <p className="text-slate-500 font-medium">Create and coordinate provincial workshops and seminars.</p>
        </div>
        <Button className="h-14 px-8 rounded-2xl">
          <Plus size={20} className="mr-2" />
          Create New Event
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input 
            type="text" 
            placeholder="Filter events..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl outline-none focus:bg-white border border-transparent focus:border-primary/20 transition-all text-sm font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="accent" className="h-12 rounded-xl text-xs font-black uppercase tracking-widest">
            <Filter size={16} className="mr-2" />
            Filter By Status
          </Button>
        </div>
      </div>

      {/* Events Table */}
      <AdminTable headers={["Event Title", "Date", "Venue", "Status", "Actions"]}>
        {mockEvents.map((event) => (
          <tr key={event.id} className="group hover:bg-slate-50/50 transition-colors">
            <td className="px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{event.title}</p>
                  <p className="text-xs text-slate-400 font-medium truncate max-w-[200px]">{event.description}</p>
                </div>
              </div>
            </td>
            <td className="px-8 py-6">
              <p className="text-sm font-bold text-slate-700">{event.date}</p>
            </td>
            <td className="px-8 py-6">
              <p className="text-sm text-slate-500 font-medium">{event.venue}</p>
            </td>
            <td className="px-8 py-6">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                event.type === "Upcoming" ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-400"
              }`}>
                {event.type}
              </span>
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

      <div className="p-8 bg-primary/5 border-2 border-dashed border-primary/20 rounded-[2.5rem] text-center max-w-2xl mx-auto">
        <h4 className="text-lg font-poppins font-bold text-primary mb-2 tracking-tight">Developer Note</h4>
        <p className="text-slate-600 text-sm leading-relaxed">
          This UI is built for Next.js Server Actions or API integration. Backend developers can implement form modals for adding/editing events using standard React form patterns.
        </p>
      </div>
    </div>
  );
};

export default EventsManagement;
