import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, centered = false, className }) => {
  return (
    <div className={cn("mb-12", centered && "text-center mx-auto max-w-3xl", className)}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-slate-300 mb-6 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={cn("h-1.5 w-24 bg-primary rounded-full mt-6 transition-all duration-300", centered && "mx-auto")}></div>
    </div>
  );
};

export default SectionHeading;
