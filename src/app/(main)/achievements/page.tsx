import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Trophy, Users, GraduationCap, School, Star, Award } from "lucide-react";

const stats = [
  { icon: <Users />, value: "5000+", label: "Teachers Trained" },
  { icon: <School />, value: "800+", label: "Schools Reached" },
  { icon: <GraduationCap />, value: "25000+", label: "Olympiad Participants" },
  { icon: <Award />, value: "150+", label: "Awards Distributed" },
];

const achievements = [
  { 
    year: "2025", 
    title: "Provincial Excellence Award", 
    desc: "Recognized by the Department of Basic Education for our significant contribution to improving Grade 12 mathematics results." 
  },
  { 
    year: "2024", 
    title: "Largest Regional Olympiad", 
    desc: "Achieved record-breaking participation with over 10,000 learners registered in the provincial first round." 
  },
  { 
    year: "2022", 
    title: "Digital Innovation in Teaching", 
    desc: "Successfully launched the provincial online resource portal, providing 24/7 access to curriculum materials." 
  },
];

const AchievementsPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Provincial Impact" 
          subtitle="Celebrating three decades of milestones and the transformative impact we've made on mathematics education."
          centered
        />

        {/* Impact Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 text-center transition-all duration-300 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                {React.cloneElement(stat.icon as React.ReactElement, { size: 36 })}
              </div>
              <div className="text-4xl font-poppins font-bold text-slate-900 mb-3">{stat.value}</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Milestone Timeline */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white overflow-hidden relative mb-32">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-poppins font-bold mb-16 tracking-tight">Our Legacy of Progress</h3>
            <div className="space-y-20 relative border-l border-white/10 ml-6 md:ml-12 pt-4">
              {achievements.map((item, idx) => (
                <div key={idx} className="relative pl-12 md:pl-20">
                  <div className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-secondary border-4 border-slate-900"></div>
                  <div className="text-secondary font-bold text-2xl mb-3 font-poppins">{item.year}</div>
                  <h4 className="text-3xl md:text-4xl font-poppins font-bold mb-4 tracking-tight">{item.title}</h4>
                  <p className="text-slate-400 text-lg max-w-3xl leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="bg-secondary/10 p-16 md:p-24 rounded-[3rem] text-center relative overflow-hidden">
          <Star className="text-secondary/20 absolute top-10 left-10" size={120} />
          <div className="relative z-10">
            <p className="text-2xl md:text-4xl text-slate-900 font-poppins font-bold leading-tight max-w-5xl mx-auto mb-12 italic">
              &quot;AMESA Limpopo has been a cornerstone of my professional growth. The provincial seminars provided me with 
              the tools to make complex mathematical concepts engaging and accessible.&quot;
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-1 px-1 bg-primary rounded-full" />
              <div className="font-poppins font-bold text-primary text-xl uppercase tracking-widest">Capricorn District Educator</div>
              <div className="w-16 h-1 px-1 bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;
