import React from "react";
import { Mail, Phone } from "lucide-react";
import { CommitteeMember } from "@/data/types";

interface CommitteeCardProps {
  member: CommitteeMember;
}

const CommitteeCard: React.FC<CommitteeCardProps> = ({ member }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-center p-8 group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="mb-8 relative inline-block">
        <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-primary/5 group-hover:border-primary/20 transition-colors">
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-secondary rounded-full border-4 border-white flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        </div>
      </div>
      <h3 className="text-xl font-poppins font-bold text-slate-900 mb-2">{member.name}</h3>
      <p className="text-primary font-semibold text-sm mb-8 uppercase tracking-wider">{member.position}</p>
      
      <div className="space-y-4">
        <a 
          href={`mailto:${member.email}`} 
          className="flex items-center justify-center text-sm text-slate-500 hover:text-primary transition-colors group/link"
        >
          <Mail size={16} className="mr-3 text-slate-400 group-hover/link:text-primary transition-colors" />
          <span className="truncate">{member.email}</span>
        </a>
        <a 
          href={`tel:${member.phone}`} 
          className="flex items-center justify-center text-sm text-slate-500 hover:text-primary transition-colors group/link"
        >
          <Phone size={16} className="mr-3 text-slate-400 group-hover/link:text-primary transition-colors" />
          <span>{member.phone}</span>
        </a>
      </div>
    </div>
  );
};

export default CommitteeCard;
