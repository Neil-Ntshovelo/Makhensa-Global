import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Briefcase, Users, Trophy, Search, Mic, Share2, Target, Eye, History } from "lucide-react";

const objectives = [
  { icon: <Briefcase />, title: "Professional Development", desc: "Coordinating high-impact workshops and provincial seminars for teacher growth." },
  { icon: <Users />, title: "Teacher Support", desc: "Providing specialized resources and networking ecosystems for mathematics educators." },
  { icon: <Trophy />, title: "Olympiads", desc: "Managing prestigious mathematics competitions for learners across all school phases." },
  { icon: <Search />, title: "Scientific Research", desc: "Promoting and publishing critical research in the field of mathematics education." },
  { icon: <Mic />, title: "Annual Conferences", desc: "Hosting the province's largest gathering of mathematics experts and innovators." },
  { icon: <Share2 />, title: "Strategic Networking", desc: "Liaising with national and international bodies to share global best practices." },
];

const timeline = [
  { year: "1994", event: "AMESA Founded nationally as the professional home for mathematics educators." },
  { year: "1998", event: "Limpopo Provincial Branch officially established with a five-district structure." },
  { year: "2010", event: "Major digital transformation of the Regional Mathematics Olympiad registration systems." },
  { year: "Current", event: "Supporting over 10,000 learners and 5,000 teachers annually through diverse programmes." },
];

const AboutPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Who We Are */}
        <section className="mb-32">
          <SectionHeading title="Architecting Excellence" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <p className="text-slate-600 text-xl leading-relaxed font-medium">
                AMESA Limpopo is the specialized provincial chapter of the Association for Mathematics Education of South Africa, 
                dedicated to promoting a culture of mathematical excellence across the entire province.
              </p>
              
              <div className="grid grid-cols-1 gap-8">
                <div className="bg-primary/5 p-10 rounded-[2.5rem] border border-primary/10 group hover:bg-primary transition-all duration-500">
                  <div className="flex items-center gap-5 mb-4 text-primary group-hover:text-white transition-colors">
                    <Eye size={28} />
                    <h3 className="text-2xl font-poppins font-bold">Our Vision</h3>
                  </div>
                  <p className="text-slate-600 group-hover:text-white/80 transition-colors text-lg font-medium leading-relaxed">
                    To inspire and lead the transformation of mathematics education through innovation, global collaboration, and continuous professional evolution.
                  </p>
                </div>
                
                <div className="bg-secondary/10 p-10 rounded-[2.5rem] border border-secondary/20 group hover:bg-secondary transition-all duration-500">
                  <div className="flex items-center gap-5 mb-4 text-secondary-dark group-hover:text-slate-900 transition-colors">
                    <Target size={28} />
                    <h3 className="text-2xl font-poppins font-bold">Our Mission</h3>
                  </div>
                  <p className="text-slate-600 group-hover:text-slate-900/80 transition-colors text-lg font-medium leading-relaxed">
                    To improve the standard of mathematics teaching and learning by empowering educators, supporting learners, and fostering a research-driven educational ecosystem.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white relative z-10">
                <img src="https://images.pexels.com/photos/8617764/pexels-photo-8617764.jpeg" alt="AMESA History" className="w-full h-auto transition-transform duration-[8s] hover:scale-110" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full z-0 blur-3xl" />
              <div className="absolute top-10 right-10 bg-slate-900 text-white p-8 rounded-3xl shadow-xl z-20 max-w-[200px]">
                <p className="text-4xl font-poppins font-black text-secondary mb-2">30+</p>
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 leading-tight">Years of Mathematics Advocacy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="mb-32 bg-slate-50 p-12 md:p-24 rounded-[3.5rem] border border-slate-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <SectionHeading title="Provincial Objectives" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
            {objectives.map((obj, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group border border-slate-50">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  {React.cloneElement(obj.icon as React.ReactElement, { size: 32 })}
                </div>
                <h4 className="text-xl font-poppins font-bold text-slate-900 mb-4">{obj.title}</h4>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* History */}
        <section>
          <div className="flex items-center gap-6 mb-16">
            <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-secondary">
              <History size={28} />
            </div>
            <h3 className="text-3xl font-poppins font-bold text-slate-900">Historical Timeline</h3>
            <div className="h-px bg-slate-100 flex-grow hidden md:block" />
          </div>
          
          <div className="relative border-l-4 border-slate-100 ml-6 md:ml-12 mt-12 space-y-20 pt-4">
            {timeline.map((item, idx) => (
              <div key={idx} className="relative pl-12 md:pl-20 group">
                <div className="absolute -left-[14px] top-2 w-6 h-6 rounded-full bg-white border-4 border-slate-100 group-hover:border-primary transition-colors duration-500">
                  <div className="w-full h-full rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-3xl font-poppins font-black text-slate-200 group-hover:text-primary transition-colors mb-3 leading-none">{item.year}</div>
                <div className="text-xl text-slate-600 font-medium leading-relaxed max-w-2xl">{item.event}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
