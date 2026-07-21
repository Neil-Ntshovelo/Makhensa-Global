"use client";

import React, { useState } from "react";
import AdminTable from "@/components/admin/AdminTable";
import Button from "@/components/ui/Button";
import { Plus, Edit2, Trash2, Search, Mail, Phone } from "lucide-react";
import { committee as mockCommittee } from "@/data/mockData";

const CommitteeManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">Provincial Committee</h1>
          <p className="text-slate-500 font-medium">Manage executive members and district coordinators.</p>
        </div>
        <Button className="h-14 px-8 rounded-2xl">
          <Plus size={20} className="mr-2" />
          Add Committee Member
        </Button>
      </div>

      {/* Filter */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
        <input 
          type="text" 
          placeholder="Search by name or position..." 
          className="w-full pl-12 pr-4 py-3 bg-white rounded-xl outline-none focus:bg-white border border-slate-200 focus:border-primary/20 transition-all text-sm font-medium shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Committee Table */}
      <AdminTable headers={["Member Profile", "Position", "Contact Info", "Actions"]}>
        {mockCommittee.map((member, idx) => (
          <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
            <td className="px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border-2 border-slate-100">
                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-bold text-slate-900 text-sm">{member.name}</p>
              </div>
            </td>
            <td className="px-8 py-6">
              <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-md">
                {member.position}
              </span>
            </td>
            <td className="px-8 py-6">
              <div className="space-y-1">
                <div className="flex items-center text-xs text-slate-500 font-medium">
                  <Mail size={12} className="mr-2 opacity-50" />
                  {member.email}
                </div>
                <div className="flex items-center text-xs text-slate-500 font-medium">
                  <Phone size={12} className="mr-2 opacity-50" />
                  {member.phone}
                </div>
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

export default CommitteeManagement;
