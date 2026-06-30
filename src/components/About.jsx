import React from "react";
import AboutImage from "../assets/aboutImage.jpg";
import { Link } from "react-router-dom";
import Testimony from "./Testimony";

const About = () => {
  return (
    <div className="bg-white">
      {/* HERO SECTION - Institutional Editorial Style */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src={AboutImage}
          alt="Business Education"
          className="absolute w-full h-full object-cover grayscale brightness-50 contrast-125"
        />
        <div className="relative text-center max-w-5xl px-6 z-10">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] tracking-tight">
            Building Future Leaders Through <br />
            <span className="italic font-normal">Technology</span> & Business.
          </h1>
          <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-sans leading-relaxed">
            At Makhensa Global, we equip individuals with technical immersion, 
            entrepreneurial rigor, and the strategic foresight to navigate 
            the global digital economy.
          </p>
        </div>
      </section>

      {/* CORE IDENTITY SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-24 lg:py-32 space-y-24 sm:space-y-32 lg:space-y-48">
        
        {/* VISION: Institutional Column Layout */}
        <section className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          <div className="lg:w-1/3 shrink-0">
            <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-6">
              Institutional Vision
            </h3>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#002147] leading-[1.1] tracking-tight">
              A Global <br /> <span className="italic font-normal">Standard</span>.
            </h2>
          </div>
          <div className="lg:w-2/3 border-l-0 lg:border-l border-[#E5E4E2] pl-0 lg:pl-16">
            <p className="text-lg sm:text-xl md:text-2xl text-[#343434] leading-relaxed mb-10 sm:mb-16 font-sans">
              Empowering individuals and businesses to thrive through structured 
              professional education, ethical entrepreneurship, and continuous 
              technical innovation.
            </p>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              {visionData.map((vision, index) => (
                <div key={index} className="space-y-4">
                  <div className="w-12 h-[1px] bg-[#002147]"></div>
                  <p className="text-[#343434] text-sm leading-relaxed opacity-70 font-sans">
                    {vision.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MISSION: Reversed Grid Layout */}
        <section className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-24 items-start">
          <div className="lg:w-1/3 shrink-0 lg:text-right">
            <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-6">
              Our Mission
            </h3>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#002147] leading-[1.1] tracking-tight">
              Strategic <br /> <span className="italic font-normal">Advancement</span>.
            </h2>
          </div>
          <div className="lg:w-2/3 border-l-0 lg:border-r border-[#E5E4E2] pl-0 lg:pl-0 lg:pr-16">
            <p className="text-lg sm:text-xl md:text-2xl text-[#343434] leading-relaxed mb-10 sm:mb-16 font-sans">
              To provide the specialized resources, high-level mentorship, and technical 
              rigor required to cultivate professional confidence and enterprise-grade skillsets.
            </p>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {missionData.map((mission, index) => (
                <div key={index} className="border-t border-[#E5E4E2] pt-8 group">
                  <h4 className="text-[11px] tracking-[0.2em] uppercase font-black text-[#002147] mb-4 group-hover:italic transition-all">
                    {mission.title}
                  </h4>
                  <p className="text-[#343434] text-xs leading-relaxed opacity-70 font-sans">
                    {mission.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* INSTITUTIONAL ANCHOR */}
      <section className="py-20 sm:py-24 lg:py-32 bg-[#002147] text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 text-center z-10 relative">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-8 lg:mb-10 leading-tight">
            Discover Our Institutional <br /> <span className="italic font-normal">Excellence</span>.
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-10 lg:mb-14 max-w-2xl mx-auto leading-relaxed font-sans">
            Explore our comprehensive range of ICT curricula and specialized consulting 
            solutions designed to accelerate professional growth and enterprise success.
          </p>
          <Link
            to="/services-items"
            className="inline-block px-12 py-5 bg-white text-[#002147] text-xs tracking-[0.3em] uppercase font-bold hover:bg-gray-100 transition-colors shadow-2xl"
          >
            View Our Services
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS BAND */}
      <div className="bg-[#F4F0EC]/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Testimony />
        </div>
      </div>
    </div>
  );
};

const visionData = [
  {
    content:
      "Bridging the gap between established businesses and emerging enterprises, ensuring inclusive participation in the global digital economy."
  },
  {
    content:
      "Empowering individuals to establish independent, innovative enterprises through rigorous entrepreneurial thinking and technical mastery."
  },
  {
    content:
      "Providing the strategic tools and mentorship required to overcome operational challenges in the rapidly evolving global technology landscape."
  },
  {
    content:
      "Strengthening communities through sustainable economic growth driven by specialized technology development and high-value job creation."
  }
];

const missionData = [
  {
    title: "Fostering Innovation",
    description:
      "Cultivating a professional mindset that prioritizes creativity, self-reliance, and technical precision in every endeavor."
  },
  {
    title: "Strategic Mentorship",
    description:
      "Connecting emerging talent with established industry leaders to encourage high-level collaboration and institutional knowledge transfer."
  },
  {
    title: "Resource Delivery",
    description:
      "Providing the expert guidance, specialized workshops, and technical tools required to translate ambition into measurable results."
  },
  {
    title: "Inclusive Access",
    description:
      "Ensuring that quality technology education and strategic resources are accessible to diverse talent across all sectors of society."
  }
];

export default About;
