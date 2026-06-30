import React, { useMemo } from "react";
import { opportunities } from "../data/opportunities";
import { formatShortDate } from "../utils/date";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const typeLabel = {
  learnership: "Learnership",
  internship: "Internship",
};

const CurrentOpportunities = () => {
  const running = useMemo(() => {
    return opportunities
      .filter((o) => o.status === "running")
      .sort((a, b) => (a.endDate > b.endDate ? 1 : -1))
      .slice(0, 3);
  }, []);

  return (
    <section className="bg-white">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16 lg:mb-20">
        <div className="max-w-2xl">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-4">
            Future Talent
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#002147] leading-tight">
            Academic & <span className="italic font-normal">Career</span> Development.
          </h2>
          <p className="text-[#343434] mt-8 text-lg md:text-xl font-sans leading-relaxed">
            Our learnerships and internships are designed to bridge the gap between education 
            and industry excellence, providing students with critical technical immersion.
          </p>
        </div>

        <Link
          to="/programs"
          className="group flex items-center gap-4 text-[#002147] text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300"
        >
          <span className="border-b border-[#002147] pb-1">View All Programs</span>
          <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>

      {/* Swiss Grid List */}
      <div className="border-t border-[#E5E4E2]">
        {running.length === 0 ? (
          <div className="py-20 text-center border-b border-[#E5E4E2]">
            <p className="text-gray-400 font-serif italic text-xl">No active opportunities at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E4E2] border-b border-[#E5E4E2]">
            {running.map((o) => (
              <div key={o.id} className="p-8 lg:p-12 hover:bg-[#F4F0EC]/50 transition-colors flex flex-col group h-full">
                <div className="flex items-center gap-4 mb-10">
                  <span className="text-[9px] tracking-[0.2em] uppercase font-black bg-[#002147] text-white px-3 py-1.5">
                    {typeLabel[o.category] ?? o.category}
                  </span>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">
                    {o.location}
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-serif text-[#002147] mb-8 leading-[1.2] group-hover:italic transition-all">
                  {o.title}
                </h3>

                <p className="text-[#343434] text-sm leading-relaxed mb-10 opacity-70 group-hover:opacity-100 transition-opacity">
                  {o.description}
                </p>

                <div className="mt-auto pt-8 border-t border-[#E5E4E2]/50 flex justify-between items-center">
                  <div className="text-[10px] tracking-[0.1em] uppercase font-bold text-gray-500">
                    Closes: {formatShortDate(o.applicationDeadline)}
                  </div>
                  <Link 
                    to="/programs" 
                    className="text-[#002147] text-xs font-bold border-b border-transparent hover:border-[#002147] transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CurrentOpportunities;
