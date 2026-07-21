"use client";

import React from "react";
import { MessageSquare, Calendar, Users, Mail } from "lucide-react";

const stats = [
  { label: "Total Members", value: "1,248", icon: <Users size={20} />, color: "bg-primary" },
  { label: "Pending Messages", value: "12", icon: <MessageSquare size={20} />, color: "bg-primary/80" },
  { label: "Active Events", value: "4", icon: <Calendar size={20} />, color: "bg-secondary" },
  { label: "Subscribers", value: "3,500", icon: <Mail size={20} />, color: "bg-secondary/80" },
];

const AdminDashboard: React.FC = () => {
  return (
    <div>
      <div className="mb-12">
        <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight">Executive Dashboard</h1>
        <p className="text-slate-500 font-medium">Real-time oversight of provincial mathematics programmes.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-xl transition-all duration-500">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900 leading-none">{stat.value}</p>
            </div>
            <div className={`w-14 h-14 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Data Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-poppins font-bold text-slate-900 tracking-tight flex items-center">
                <MessageSquare size={20} className="mr-3 text-primary" />
                Incoming Inquiries
              </h3>
              <button className="text-xs font-black uppercase tracking-widest text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {[
                { subject: "Membership Renewal Inquiry", user: "sarah.m@edu.lp", time: "2h ago" },
                { subject: "Olympiad Registration Question", user: "principal@greensky.edu", time: "5h ago" },
                { subject: "Resource Contribution", user: "thabo.d@ul.ac.za", time: "1d ago" }
              ].map((msg, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-2xl flex justify-between items-center group cursor-pointer hover:bg-slate-100 transition-colors">
                  <div className="flex items-center space-x-6">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm mb-1">{msg.subject}</p>
                      <p className="text-xs text-slate-500 font-medium">{msg.user}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{msg.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 h-full">
            <h3 className="text-xl font-poppins font-bold text-slate-900 tracking-tight mb-10 flex items-center">
              <Calendar size={20} className="mr-3 text-primary" />
              Upcoming Status
            </h3>
            <div className="space-y-8">
              {[
                { title: "Annual Seminar 2026", progress: 85, reg: 120 },
                { title: "Regional Olympiad Round 1", progress: 40, reg: 4500 }
              ].map((event, i) => (
                <div key={i} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{event.title}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{event.reg} Registered</p>
                    </div>
                    <span className="text-xs font-black text-primary">{event.progress}%</span>
                  </div>
                  <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full shadow-lg transition-all" style={{ width: `${event.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 p-6 bg-primary/5 border-2 border-dashed border-primary/20 rounded-3xl text-center">
              <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 italic">System Notice</p>
              <p className="text-slate-600 text-xs font-medium leading-relaxed">
                Client can use this interface to track provincial metrics. Backend binding required for data persistence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
