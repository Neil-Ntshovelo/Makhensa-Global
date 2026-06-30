import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const navigate = useNavigate();

  const handleReadMore = useCallback(
    (id) => {
      navigate(`/services-items/${id}`);
    },
    [navigate]
  );

  const services = useMemo(
    () => [
      {
        id: 1,
        title: "Makhensa Global Tech Solutions",
        image: "https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg",
        description:
          "Advanced ICT services designed to enhance operational efficiency, improve customer experiences, and support digital transformation for modern enterprise.",
      },
      {
        id: 2,
        title: "Makhensa Global Internships & Learnerships",
        image: "https://images.pexels.com/photos/8117479/pexels-photo-8117479.jpeg",
        description:
          "Work-based learning programs providing students with real industry experience while developing critical technical skills for the modern workplace.",
      },
      {
        id: 3,
        title: "Makhensa Global Training Courses",
        image: "https://images.pexels.com/photos/10498800/pexels-photo-10498800.jpeg",
        description:
          "Structured training programs that assess, develop, and certify professional competencies to support long-term career advancement.",
      },
    ],
    []
  );

  return (
    <div className="bg-white selection:bg-[#002147] selection:text-white">
      {/* SECTION HEADER: Institutional Typography */}
      <header className="mb-20 lg:mb-32">
        <h3 className="text-[10px] tracking-[0.5em] uppercase font-black text-gray-400 mb-6">
          Institutional Capabilities
        </h3>
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-[#002147] leading-[0.95] tracking-tight max-w-4xl">
          Advancing <span className="italic font-normal">digital</span> excellence through strategic infrastructure.
        </h2>
      </header>

      {/* SERVICES GRID: High-Density Editorial Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-8">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            {...service}
            onReadMore={handleReadMore}
          />
        ))}
      </div>

      {/* INSTITUTIONAL ANCHOR: Deep Navy Band */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-24 md:mt-40 p-8 sm:p-16 md:p-32 bg-[#002147] text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16 relative overflow-hidden"
      >
        <div className="max-w-2xl relative z-10">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 lg:mb-10 leading-[1.1]">Elevating Enterprise <br /> <span className="italic">Performance</span>.</h3>
          <p className="text-white/60 text-lg sm:text-xl font-sans leading-relaxed">
            Our dedicated team delivers reliable ICT solutions that help businesses adapt, 
            innovate, and grow in an evolving digital landscape. We combine industry 
            expertise with cutting-edge technology to ensure measurable results.
          </p>
        </div>
        <button 
          onClick={() => navigate('/contact')}
          className="px-12 py-6 sm:px-16 sm:py-8 bg-white text-[#002147] text-[10px] tracking-[0.4em] uppercase font-black hover:bg-gray-100 transition-all shadow-2xl shrink-0 relative z-10"
        >
          Initiate Partnership
        </button>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-[0.02] -rotate-12 translate-x-1/4"></div>
      </motion.footer>
    </div>
  );
};

export default Services;
