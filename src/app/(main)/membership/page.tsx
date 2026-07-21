import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckCircle, Users, BookOpen, Trophy, Laptop, Globe, Sparkles, Rocket, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";

const benefits = [
  { icon: <Users />, title: "Provincial Networking", desc: "Connect with 5000+ mathematics educators across 5 districts in Limpopo." },
  { icon: <Laptop />, title: "Digital CPD", desc: "Access accredited online workshops and earn certified professional points." },
  { icon: <BookOpen />, title: "Resource Vault", desc: "Exclusive 24/7 access to teaching guides, trial papers, and research archives." },
  { icon: <ShieldCheck />, title: "Advocacy", desc: "AMESA represents your professional voice in curriculum and assessment boards." },
  { icon: <Rocket />, title: "Olympiad Grants", desc: "Priority support and funding for organizing mathematics challenges in your school." },
  { icon: <Sparkles />, title: "Premium Discounts", desc: "Save up to 40% on registration fees for provincial and national AMESA conferences." },
];

const MembershipPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Elevate Your Profession" 
          subtitle="Join a dynamic association dedicated to transformation and excellence in mathematics education."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-32">
          <div>
            <div className="inline-flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded-full mb-8">
              <Trophy size={16} className="text-secondary-dark" />
              <span className="text-secondary-dark text-xs font-black uppercase tracking-widest">Why Join AMESA?</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-slate-900 mb-8 leading-tight tracking-tight">
              A Community Built <br/>By Teachers, For Teachers.
            </h2>
            
            <p className="text-slate-600 text-xl mb-12 leading-relaxed font-medium">
              &quot;All who have an interest in the teaching and learning of Mathematics should belong to this dynamic association.&quot;
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start group">
                  <div className="mr-6 text-primary bg-slate-50 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:-rotate-6 shadow-sm">
                    {React.cloneElement(benefit.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-slate-900 mb-2">{benefit.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] -z-10 transform rotate-1" />
            <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100 p-10 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -translate-y-16 translate-x-16" />
              
              <div className="text-center mb-12">
                <h3 className="text-3xl font-poppins font-bold text-slate-900 mb-4">Membership Portal</h3>
                <p className="text-slate-500 font-medium">Complete the form below to start your application.</p>
              </div>
              
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">First Name</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/10 border-transparent focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="Thabo" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Last Name</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/10 border-transparent focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="Moloi" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Professional Email</label>
                  <input type="email" className="w-full px-6 py-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/10 border-transparent focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder="t.moloi@edu.gov.za" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Limpopo District</label>
                    <select className="w-full px-6 py-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/10 border-transparent focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                      <option>Capricorn</option>
                      <option>Mopani</option>
                      <option>Sekhukhune</option>
                      <option>Vhembe</option>
                      <option>Waterberg</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Professional Role</label>
                    <select className="w-full px-6 py-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/10 border-transparent focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                      <option>FET Phase Teacher</option>
                      <option>Senior Phase Teacher</option>
                      <option>Inter/Found Phase</option>
                      <option>University Lecturer</option>
                    </select>
                  </div>
                </div>
                
                <Button variant="primary" className="w-full h-16 rounded-2xl text-lg font-black uppercase tracking-widest shadow-xl shadow-primary/20 mt-4">
                  Request Access
                </Button>
                
                <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-black">
                  Our secretary will contact you for payment within 48 hours.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Corporate Membership Sim */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl font-poppins font-bold mb-6 tracking-tight">Are you an Institution or School?</h3>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 font-medium">
              We offer group membership packages for entire school departments and educational institutions. 
              Improve the collective capacity of your mathematics staff.
            </p>
            <button className="text-secondary font-black uppercase tracking-[0.3em] text-xs flex items-center justify-center mx-auto hover:gap-4 transition-all">
              School Packages <ArrowRight className="ml-3" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPage;
