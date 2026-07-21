"use client";

import React from "react";
import { Search, Bell } from "lucide-react";

const Header = () => {
  return (
    <header className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-10 shadow-sm sticky top-0 z-10">
      <div className="relative w-96 group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search admin modules..." 
          className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl outline-none focus:bg-white border border-transparent focus:border-primary/20 transition-all text-sm font-medium"
        />
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white" />
        </button>
        <div className="h-10 w-px bg-slate-100" />
        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-slate-900 leading-none">Admin User</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Provincial Secretary</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black">
            AS
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
