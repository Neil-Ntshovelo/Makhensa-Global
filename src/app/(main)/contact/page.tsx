import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Phone, Mail, MapPin, Send, Clock, Globe } from "lucide-react";
import Button from "@/components/ui/Button";

const ContactPage: React.FC = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Whether you're looking for support, partnership, or general inquiries, our provincial team is ready to assist you."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-32">
          {/* Contact Details Cards */}
          {[
            { icon: <Phone />, title: "Call Us", info: "+27 (0) 15 123 4567", sub: "Mon - Fri, 08:00 - 16:30", color: "text-primary bg-primary/5" },
            { icon: <Mail />, title: "Email Address", info: "info@amesalimpopo.org.za", sub: "We respond within 24 hours", color: "text-secondary bg-secondary/10" },
            { icon: <MapPin />, title: "Provincial Office", info: "Polokwane Central, LP", sub: "Limpopo, South Africa", color: "text-primary bg-primary/5" }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-10 rounded-[2.5rem] text-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
              <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-8 transform group-hover:scale-110 transition-transform duration-500`}>
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <h4 className="text-xl font-poppins font-bold text-slate-900 mb-2">{item.title}</h4>
              <p className="text-slate-900 font-bold mb-1">{item.info}</p>
              <p className="text-slate-500 text-sm font-medium">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          {/* Contact Form */}
          <div className="bg-secondary rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-poppins font-bold mb-4 tracking-tight text-primary">Send a Message</h3>
              <p className="text-slate-300 mb-12 text-lg">Use the form below to reach out to our provincial secretary directly.</p>
              
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:border-primary outline-none transition-all placeholder:text-slate-600 font-medium text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:border-primary outline-none transition-all placeholder:text-slate-600 font-medium text-white" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Subject</label>
                  <input type="text" placeholder="Membership Inquiry" className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:border-primary outline-none transition-all placeholder:text-slate-600 font-medium text-white" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Your Message</label>
                  <textarea rows={5} placeholder="How can we help you today?" className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:border-primary outline-none transition-all placeholder:text-slate-600 font-medium resize-none text-white" />
                </div>
                
                <Button variant="primary" className="w-full h-16 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  <Send size={20} className="mr-3" />
                  Transmit Message
                </Button>
              </form>
            </div>
          </div>

          {/* Map & Office Card */}
          <div className="flex flex-col gap-10">
            <div className="flex-grow rounded-[3rem] overflow-hidden shadow-2xl relative min-h-[450px] bg-slate-100 border border-slate-200">
              {/* Interactive Map Placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300 p-12 text-center">
                <Globe size={80} className="mb-6 opacity-10 animate-spin-slow" />
                <p className="font-poppins font-black text-2xl uppercase tracking-tighter opacity-20">Live Map Integration Required</p>
                <p className="max-w-xs mt-4 text-sm font-medium opacity-40 italic">Google Maps API will be connected by the backend developer to show our precise Polokwane office location.</p>
              </div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Office Location</p>
                  <p className="text-slate-900 font-poppins font-bold">Polokwane Central, Limpopo</p>
                </div>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                  <MapPin size={24} />
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
              <h4 className="text-2xl font-poppins font-bold text-slate-900 mb-8 flex items-center">
                <Clock className="mr-4 text-primary" size={24} />
                Official Hours
              </h4>
              <ul className="space-y-6">
                {[
                  { day: "Monday - Thursday", time: "08:00 - 16:30" },
                  { day: "Friday", time: "08:00 - 15:00" },
                  { day: "Weekends", time: "Closed", alert: true }
                ].map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                    <span className="font-semibold text-slate-700">{item.day}</span>
                    <span className={item.alert ? "font-black text-red-500 uppercase tracking-widest text-xs" : "font-poppins font-bold text-slate-900"}>{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
