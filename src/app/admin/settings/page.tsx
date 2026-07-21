"use client";

import React from "react";
import Button from "@/components/ui/Button";
import { Settings, Shield, Bell, Database, Globe } from "lucide-react";

const SettingsPage = () => {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">System Settings</h1>
        <p className="text-slate-500 font-medium">Configure provincial platform parameters and access controls.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {[
            { title: "General Configuration", icon: <Settings size={20} />, desc: "Update website name, contact details, and primary provincial metadata." },
            { title: "Security & Access", icon: <Shield size={20} />, desc: "Manage authorized administrative personnel and password policies." },
            { title: "Notification Settings", icon: <Bell size={20} />, desc: "Configure automated email alerts for membership renewals and inquiries." },
            { title: "Regional Data Sync", icon: <Database size={20} />, desc: "Manage database backups and regional district synchronization." },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-xl transition-all duration-500">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h4>
                  <p className="text-slate-500 text-sm font-medium">{item.desc}</p>
                </div>
              </div>
              <Button variant="accent" className="h-12 px-6 rounded-xl text-xs font-black uppercase tracking-widest">Configure</Button>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-secondary p-10 rounded-[3rem] text-white relative overflow-hidden">
            <Globe className="absolute -bottom-10 -right-10 text-white/5" size={200} />
            <div className="relative z-10">
              <h4 className="text-xl font-poppins font-bold mb-4 tracking-tight">Platform Status</h4>
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-sm font-bold uppercase tracking-widest">Production Ready</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Your provincial platform is currently running on Next.js 14. All core modules are initialized and themed.
              </p>
              <div className="pt-8 border-t border-white/10">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Technical Core</p>
                <p className="font-mono text-xs">v1.4.2-AMESA-LP</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
