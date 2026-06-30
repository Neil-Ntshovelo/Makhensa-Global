import React, { useMemo } from "react";
import { jobs } from "../data/jobs";
import { formatShortDate } from "../utils/date";
import { Link } from "react-router-dom";
import { ArrowUpRight, Briefcase } from "lucide-react";

const CurrentJobs = () => {
  const openJobs = useMemo(() => {
    return jobs
      .filter((j) => j.status === "running")
      .sort((a, b) => (a.closingDate > b.closingDate ? 1 : -1))
      .slice(0, 3);
  }, []);

  return (
    <section className="bg-white">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16 lg:mb-20">
        <div className="max-w-2xl">
          <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-4">
            Career Openings
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#002147] leading-tight">
            Join Our <span className="italic font-normal">Global</span> Network.
          </h2>
          <p className="text-[#343434] mt-8 text-lg md:text-xl font-sans leading-relaxed">
            We are looking for individuals who are passionate about technology, innovation, 
            and making a meaningful impact in the digital landscape.
          </p>
        </div>

        <Link
          to="/jobs"
          className="group flex items-center gap-4 text-[#002147] text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300"
        >
          <span className="border-b border-[#002147] pb-1">Browse All Roles</span>
          <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>

      {/* Swiss Grid List */}
      <div className="border-t border-[#E5E4E2]">
        {openJobs.length === 0 ? (
          <div className="py-20 text-center border-b border-[#E5E4E2]">
            <p className="text-gray-400 font-serif italic text-xl">No open roles found at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E4E2] border-b border-[#E5E4E2]">
            {openJobs.map((j) => (
              <div key={j.id} className="p-8 lg:p-12 hover:bg-[#F4F0EC]/50 transition-colors flex flex-col group h-full">
                <div className="flex items-center gap-4 mb-10">
                  <div className="bg-[#002147] p-2 text-white">
                    <Briefcase size={14} />
                  </div>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">
                    {j.employmentType} • {j.location}
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-serif text-[#002147] mb-8 leading-[1.2] group-hover:italic transition-all">
                  {j.title}
                </h3>

                <p className="text-[#343434] text-sm leading-relaxed mb-10 opacity-70 group-hover:opacity-100 transition-opacity">
                  {j.description}
                </p>

                <div className="mt-auto pt-8 border-t border-[#E5E4E2]/50 flex justify-between items-center">
                  <div className="text-[10px] tracking-[0.1em] uppercase font-bold text-gray-500">
                    Closing: {formatShortDate(j.closingDate)}
                  </div>
                  <Link 
                    to="/jobs" 
                    className="text-[#002147] text-xs font-bold border-b border-transparent hover:border-[#002147] transition-all"
                  >
                    View Role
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

export default CurrentJobs;
