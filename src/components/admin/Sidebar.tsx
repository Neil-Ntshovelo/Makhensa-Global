"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Calendar, 
  Newspaper, 
  Download, 
  Image as ImageIcon, 
  Users, 
  Settings, 
  LogOut 
} from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logoImage.png";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { label: "Events", icon: Calendar, href: "/admin/events" },
  { label: "News & Articles", icon: Newspaper, href: "/admin/news" },
  { label: "Resource Hub", icon: Download, href: "/admin/resources" },
  { label: "Gallery Media", icon: ImageIcon, href: "/admin/gallery" },
  { label: "Committee", icon: Users, href: "/admin/committee" },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-secondary text-white flex flex-col shadow-2xl z-20 h-screen fixed left-0 top-0">
      <div className="p-8 border-b border-white/5">
        <Link href="/admin" className="flex items-center space-x-3 mb-2 group">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center overflow-hidden p-1 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
            <Image 
              src={logo} 
              alt="AMESA Logo" 
              width={32} 
              height={32}
              className="object-contain"
            />
          </div>
          <h2 className="text-xl font-poppins font-black tracking-tighter text-white">AMESA <span className="text-primary">Admin</span></h2>
        </Link>
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Limpopo Province</p>
      </div>

      <nav className="flex-grow p-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href} 
              className={cn(
                "flex items-center p-4 rounded-2xl text-sm font-bold transition-all duration-300",
                isActive 
                  ? "bg-primary text-white shadow-xl shadow-primary/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={20} className={cn("mr-4", isActive ? "opacity-100" : "opacity-70")} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-6 border-t border-white/5">
        <div className="mb-4">
          <Link 
            href="/admin/settings"
            className={cn(
              "flex items-center p-4 rounded-2xl text-sm font-bold transition-all duration-300",
              pathname === "/admin/settings" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
            )}
          >
            <Settings size={20} className="mr-4 opacity-70" />
            Settings
          </Link>
        </div>
        <button className="w-full flex items-center p-4 rounded-2xl text-sm font-bold text-primary hover:bg-primary/10 transition-colors">
          <LogOut className="mr-4" size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
