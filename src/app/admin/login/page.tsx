"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Shield, Lock, Mail, ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import logo from "@/assets/logoImage.png";

const AdminLoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock authentication delay
    setTimeout(() => {
      router.push("/admin");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center space-x-3 mb-8 group">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center overflow-hidden p-2 shadow-2xl shadow-primary/20 group-hover:scale-110 transition-transform">
              <Image 
                src={logo} 
                alt="AMESA Logo" 
                width={50} 
                height={50}
                className="object-contain"
              />
            </div>
            <span className="text-3xl font-poppins font-black text-secondary tracking-tighter">AMESA <span className="text-primary">LP</span></span>
          </Link>
          <h1 className="text-3xl font-poppins font-bold text-secondary tracking-tight mb-3">Provincial Portal</h1>
          <p className="text-slate-500 font-medium">Authorized Personnel Access Only</p>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-secondary/5 border border-slate-100">
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                <input 
                  type="email" 
                  placeholder="admin@amesalimpopo.org.za" 
                  required
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/20 outline-none transition-all font-medium text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/20 outline-none transition-all font-medium text-slate-900"
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-200 text-primary focus:ring-primary/20" />
                <span className="text-sm font-bold text-slate-500 group-hover:text-secondary transition-colors">Remember me</span>
              </label>
              <button type="button" className="text-sm font-bold text-primary hover:underline">Reset Code</button>
            </div>

            <Button 
              type="submit" 
              className="w-full h-18 rounded-2xl text-lg font-bold group"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying...</span>
                </div>
              ) : (
                <>
                  Access System
                  <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-secondary/5 rounded-full border border-secondary/10">
            <Sparkles size={14} className="text-primary" />
            <p className="text-[10px] font-black uppercase tracking-widest text-secondary/60 leading-none">Powered by AMESA National Hub</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
