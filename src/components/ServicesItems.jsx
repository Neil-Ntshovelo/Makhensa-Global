import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Makhensa Global Tech Solutions",
    description:
      "Enterprise-grade ICT services engineered to scale organizational capability, foster innovation, and maintain competitive dominance in the global digital landscape.",
    items: [
      "Strategic IT Consulting",
      "Cloud Architecture & Integration",
      "Bespoke Software Development",
      "Critical Network Infrastructure",
      "Managed Enterprise Services",
      "Technical Support & HelpDesk",
      "Advanced Data Analytics",
    ],
    image: "https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg",
    imageAlt: "Modern industrial technology infrastructure",
  },
  {
    id: 2,
    title: "Makhensa Global Internships & Learnerships",
    description:
      "High-immersion workplace programs designed to equip graduates with rigorous technical experience and the professional confidence required for industry leadership.",
    items: [
      "External Audit & Risk",
      "ICT Systems Administration",
      "Financial Accounting & Governance",
      "Organizational Risk Management",
      "Corporate Tax Advisory",
      "Advanced Software Engineering",
      "Financial Investment Strategy",
      "Systems & Programme Analysis",
    ],
    image: "https://images.pexels.com/photos/8117479/pexels-photo-8117479.jpeg",
    imageAlt: "Institutional learning and collaboration",
  },
  {
    id: 3,
    title: "Makhensa Global Training Courses",
    description:
      "Specialized certification programs that validate and advance technical competencies, supporting sustainable career growth and institutional recognition.",
    items: [
      "Professional ICT Development",
      "Corporate Leadership Training",
      "Digital Transformation Strategy",
      "Enterprise Security Standards",
    ],
    image: "https://images.pexels.com/photos/10498800/pexels-photo-10498800.jpeg",
    imageAlt: "Academic seminar in a modern lecture hall",
  },
];

const ServicesItems = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = services.find((s) => s.id === parseInt(id));

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#002147] font-serif text-3xl italic">
        Curriculum not identified.
      </div>
    );
  }

  // Safer title splitting logic
  const titleParts = service.title.split(' ');
  const hasMultipleWords = titleParts.length > 1;
  const mainTitle = hasMultipleWords ? titleParts.slice(0, -1).join(' ') : service.title;
  const lastWord = hasMultipleWords ? titleParts[titleParts.length - 1] : "";

  return (
    <section className="bg-white min-h-screen selection:bg-[#002147] selection:text-white">
      {/* Editorial Header Band */}
      <header className="border-b border-[#E5E4E2] py-16 px-6 lg:px-12 bg-[#F4F0EC]/20">
        <div className="max-w-7xl mx-auto">
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/services-items")}
            className="group flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase font-black text-gray-400 mb-12 hover:text-[#002147] transition-all"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Return to Core Capabilities
          </motion.button>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-[#002147] leading-[0.95] tracking-tight"
          >
            {mainTitle} {lastWord && <br />}
            {lastWord && <span className="italic font-normal">{lastWord}.</span>}
          </motion.h1>
        </div>
      </header>

      {/* Main Content: Swiss Grid Composition */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 md:py-24 lg:py-40">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-32 items-start">

          {/* IMAGE COLUMN */}
          <motion.aside
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full lg:w-[42%] shrink-0"
          >
            <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-gray-100 border border-[#E5E4E2]">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-105 contrast-125 transition-transform duration-[2s] hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#002147]/5 mix-blend-multiply"></div>
            </div>
            <p className="mt-6 text-[9px] tracking-[0.2em] uppercase font-bold text-gray-300 select-none">
              Institutional Asset Ref. {service.id.toString().padStart(3, '0')}
            </p>
          </motion.aside>

          {/* CONTENT COLUMN */}
          <article className="flex-1 space-y-24">
            {/* Overview Section */}
            <section>
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-black text-[#002147] mb-8 opacity-40">
                Programme Overview
              </h3>
              <p className="text-lg sm:text-xl md:text-3xl text-[#343434] leading-[1.4] font-sans font-medium tracking-tight">
                {service.description}
              </p>
            </section>

            {/* List Section: Minimalist Rows */}
            <section className="border-t border-[#E5E4E2] pt-16">
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-black text-[#002147] mb-12 opacity-40">
                Technical Tracks
              </h3>
              <div className="space-y-6">
                {service.items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-6 group py-2"
                  >
                    <span className="text-[10px] font-serif italic text-gray-300 group-hover:text-[#002147] transition-colors mt-2">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <h4 className="text-lg md:text-xl text-[#343434] font-sans opacity-70 group-hover:opacity-100 group-hover:pl-4 transition-all duration-300">
                      {item}
                    </h4>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="border-t border-[#002147] pt-16">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
                <div className="max-w-xs">
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Contact the administrative office to receive the detailed institutional syllabus and enrollment schedule.
                  </p>
                </div>
                <button
                  onClick={() => navigate("/contact")}
                  className="px-12 py-6 bg-[#002147] text-white text-[10px] tracking-[0.4em] uppercase font-black hover:bg-[#002147]/95 transition-all shadow-2xl shrink-0"
                >
                  Initiate Inquiry
                </button>
              </div>
            </section>
          </article>

        </div>
      </main>
    </section>
  );
};

export default ServicesItems;
