"use client";

import React, { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ChevronDown, Plus, Minus, HelpCircle, MessageCircle, ArrowRight } from "lucide-react";
import { faqs } from "@/data/mockData";
import { cn } from "@/lib/utils";

const FAQPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="pt-40 pb-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Inquiry Center" 
          subtitle="Everything you need to know about AMESA Limpopo membership, competitions, and regional programmes."
          centered
        />

        <div className="space-y-6 mb-24">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={cn(
                  "bg-white rounded-3xl border transition-all duration-500 overflow-hidden",
                  isOpen ? "border-primary/20 shadow-2xl shadow-primary/5" : "border-slate-100 shadow-sm"
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-8 py-8 flex items-center justify-between text-left group"
                >
                  <div className="flex items-center gap-5">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                      isOpen ? "bg-primary text-white" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"
                    )}>
                      <HelpCircle size={20} />
                    </div>
                    <span className={cn(
                      "font-poppins font-bold lg:text-xl transition-colors",
                      isOpen ? "text-primary" : "text-slate-900"
                    )}>
                      {faq.question}
                    </span>
                  </div>
                  <div className={cn(
                    "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500",
                    isOpen ? "border-primary text-primary rotate-180" : "border-slate-200 text-slate-300"
                  )}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                
                <div 
                  className={cn(
                    "transition-all duration-500 ease-in-out",
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="px-8 pb-10 ml-14 text-slate-600 text-lg leading-relaxed font-medium max-w-2xl border-t border-slate-50 pt-8 mt-2">
                    {faq.answer}
                    <div className="mt-8 flex gap-4">
                      <button className="text-xs font-black uppercase tracking-[0.2em] text-primary flex items-center hover:gap-2 transition-all">
                        Learn More <ArrowRight size={14} className="ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-700" />
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center text-slate-900 mb-8 shadow-xl shadow-secondary/10">
              <MessageCircle size={36} />
            </div>
            <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-6 tracking-tight">Still have questions?</h3>
            <p className="text-slate-400 text-lg max-w-xl mb-12 font-medium">
              If your question isn&apos;t addressed here, please send a message to our provincial support team and we&apos;ll get back to you personally.
            </p>
            <a 
              href="/contact" 
              className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-secondary transition-all shadow-2xl"
            >
              Contact Support Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
