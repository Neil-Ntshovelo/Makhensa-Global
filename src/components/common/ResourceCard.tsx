import React from "react";
import { Download, FileText, FileArchive, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { Resource } from "@/data/types";

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-primary/30 hover:shadow-md transition-all duration-300 group">
      <div className="flex items-center space-x-6 w-full">
        <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/5 transition-colors flex-shrink-0">
          {resource.type === "PDF" ? <FileText size={28} /> : <FileArchive size={28} />}
        </div>
        <div className="min-w-0 flex-grow">
          <h4 className="font-poppins font-bold text-slate-900 text-lg mb-1 truncate group-hover:text-primary transition-colors">
            {resource.title}
          </h4>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 uppercase tracking-tight">
            <span className="bg-slate-100 px-2.5 py-1 rounded-md">{resource.category}</span>
            <span className="flex items-center">
              <span className="w-1 h-1 bg-slate-300 rounded-full mx-2 hidden sm:inline" />
              {resource.date}
            </span>
          </div>
        </div>
      </div>
      <div className="flex w-full sm:w-auto items-center gap-2">
        <Button variant="ghost" size="md" className="flex-grow sm:flex-grow-0 group/btn font-bold text-primary">
          <Download size={18} className="mr-2 group-hover/btn:-translate-y-0.5 transition-transform" />
          Download
        </Button>
        <div className="hidden sm:flex w-8 h-8 rounded-full bg-slate-50 items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
          <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
