import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import CommitteeCard from "@/components/common/CommitteeCard";
import { committee } from "@/data/mockData";
import { Info, MapPin } from "lucide-react";

const CommitteePage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Provincial Leadership" 
          subtitle="Meet the dedicated executive committee members driving mathematics excellence across Limpopo's five districts."
          centered
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-32">
          {committee.map((member, idx) => (
            <CommitteeCard key={idx} member={member} />
          ))}
        </div>

        <section className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div>
              <div className="inline-flex items-center space-x-3 text-secondary font-black text-xs uppercase tracking-[0.4em] mb-8">
                <MapPin size={16} />
                <span>Geographic Reach</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-8 leading-tight tracking-tight">
                Operating Across <br/>Five Strategic Districts
              </h2>
              
              <p className="text-slate-400 text-lg mb-12 leading-relaxed font-medium">
                AMESA Limpopo maintains a robust organizational structure to ensure localized support for educators 
                and learners through specialized regional coordinators.
              </p>
              
              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                {["Capricorn", "Mopani", "Sekhukhune", "Vhembe", "Waterberg"].map((district) => (
                  <div key={district} className="flex items-center group">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-4 group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(244,180,0,0.5)]" />
                    <span className="font-poppins font-bold text-lg tracking-tight group-hover:text-secondary transition-colors">{district}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[2.5rem] p-10 md:p-14">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-slate-900 mb-8 shadow-xl shadow-secondary/10">
                <Info size={32} />
              </div>
              
              <h3 className="text-2xl font-poppins font-bold mb-6">Regional Coordination</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">
                Are you looking to connect with a specific district committee? Our provincial secretary provides direct 
                liaison services to put you in touch with the correct local coordinator for your school or district.
              </p>
              
              <div className="flex items-center p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mr-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <Info size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">General Inquiries</p>
                  <p className="font-poppins font-bold text-white tracking-tight">info@amesalimpopo.org.za</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CommitteePage;
