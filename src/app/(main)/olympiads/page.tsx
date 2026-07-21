import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Trophy, HelpCircle, CheckCircle, Calendar, GraduationCap, Medal, Star, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

const olympiads = [
  {
    title: "Regional Mathematics Olympiad",
    tag: "Provincial Flagship",
    description: "Our premier provincial competition specifically engineered to identify, nurture, and accelerate mathematical brilliance across Limpopo's public and private schools.",
    details: [
      "Targeted at Grades 4 to 12 across all school quintiles.",
      "Three progressive rounds: School, District, and Provincial levels.",
      "Curriculum-aligned yet challenging problem-solving sets.",
      "Prestigious provincial medals and certificates for top district performers."
    ],
    image: "https://images.pexels.com/photos/6256066/pexels-photo-6256066.jpeg"
  },
  {
    title: "South African Mathematics Olympiad (SAMO)",
    tag: "National Tier",
    description: "The apex national high school competition, organized by the SAMF and strategically supported by AMESA Limpopo to ensure provincial representation on the national stage.",
    details: [
      "Exclusively for Grades 8 to 12 learners.",
      "Three rounds of elite-level difficulty writing.",
      "Round 1 hosted locally; Round 2 and 3 at regional centers.",
      "Pathway to representing South Africa at the IMO and PAMO."
    ],
    image: "https://images.pexels.com/photos/8617870/pexels-photo-8617870.jpeg"
  },
  {
    title: "South African Mathematics Challenge (SAMC)",
    tag: "Foundational Excellence",
    description: "A high-energy, fun-filled mathematics challenge designed for primary school learners to build confidence, logic, and a lifelong passion for numerical sciences.",
    details: [
      "Optimized for primary schoolers from Grades 4 to 7.",
      "Focuses on conceptual logic, pattern recognition, and speed.",
      "Conducted annually during the second academic term.",
      "Emphasis on collaborative participation and teacher-led motivation."
    ],
    image: "https://images.pexels.com/photos/5212341/pexels-photo-5212341.jpeg"
  }
];

const OlympiadsPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="w-20 h-20 bg-primary/10 rounded-[2.5rem] flex items-center justify-center text-primary mb-10 shadow-xl shadow-primary/5 transform -rotate-6">
            <Medal size={40} />
          </div>
          <SectionHeading 
            title="The Arena of Excellence" 
            subtitle="AMESA Limpopo manages a suite of competitive mathematics programmes designed to cultivate the next generation of logical thinkers and problem solvers."
            centered
            className="mb-0"
          />
        </div>

        {/* Olympiad Sections */}
        <div className="space-y-40">
          {olympiads.map((item, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row gap-24 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="inline-flex items-center space-x-3 bg-primary/5 px-4 py-2 rounded-full mb-8">
                  <Star size={16} className="text-primary" />
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.2em]">{item.tag}</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-poppins font-bold text-secondary mb-8 leading-tight tracking-tight">{item.title}</h2>
                
                <p className="text-slate-500 text-xl mb-12 leading-relaxed font-medium">
                  {item.description}
                </p>
                
                <ul className="space-y-6 mb-12">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start group">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-5 mt-1 group-hover:bg-primary group-hover:text-white transition-all duration-300 flex-shrink-0">
                        <CheckCircle size={14} className="text-primary group-hover:text-white" />
                      </div>
                      <span className="text-slate-600 font-medium">{detail}</span>
                    </li>
                  ))}
                </ul>

                <Button variant="primary" size="lg" className="h-16 px-10 rounded-2xl shadow-xl shadow-primary/10 group">
                  Register Your School
                  <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              
              <div className="flex-1 relative">
                <div className="rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] relative z-10 border-8 border-white group">
                  <img src={item.image} alt={item.title} className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-[10s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className={`absolute -bottom-12 -right-12 w-80 h-80 bg-primary/5 rounded-full z-0 blur-3xl ${idx % 2 !== 0 ? '-right-auto -left-12' : ''}`} />
                
                {/* Float Card */}
                <div className={`absolute bottom-10 z-20 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white max-w-[240px] animate-bounce-slow ${idx % 2 !== 0 ? 'right-10' : 'left-10'}`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-slate-900">
                      <Trophy size={20} />
                    </div>
                    <p className="text-xs font-black text-slate-900 uppercase tracking-widest leading-tight">National Recognition Awards</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Competitions Guide */}
        <section className="mt-48 bg-secondary rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10">
            <SectionHeading title="Participation Guide" className="text-white" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {[
                { icon: <Users />, q: "Who can participate?", a: "Any learner from Grades 4 to 12 currently enrolled in a school within Limpopo Province." },
                { icon: <Calendar />, q: "When do rounds happen?", a: "Rounds typically start in Term 2 (School/District) and culminate in Term 3 (Provincial)." },
                { icon: <GraduationCap />, q: "How to register?", a: "Schools should register their participants through district coordinators using our online portal." },
                { icon: <Medal />, q: "What are the prizes?", a: "Top performers receive provincial medals, certificates, and national training opportunities." }
              ].map((faq, i) => (
                <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-sm p-8 rounded-[2rem] hover:bg-white/10 transition-all group">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                    {React.cloneElement(faq.icon, { size: 24 })}
                  </div>
                  <h4 className="text-xl font-poppins font-bold mb-4 text-white group-hover:text-secondary transition-colors">{faq.q}</h4>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OlympiadsPage;
