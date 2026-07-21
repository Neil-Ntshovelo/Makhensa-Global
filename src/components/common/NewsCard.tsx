import React from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { NewsItem } from "@/data/types";

interface NewsCardProps {
  news: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="relative h-48 w-full">
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-primary text-xs font-semibold mb-2 uppercase tracking-wider">
          {new Date(news.date).toLocaleDateString("en-ZA", { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
        <h3 className="text-lg font-poppins font-bold mb-3 text-text line-clamp-2">{news.title}</h3>
        <p className="text-sm text-text-light mb-6 line-clamp-3">
          {news.summary}
        </p>
        <div className="mt-auto">
          <Button variant="ghost" className="p-0 text-primary font-semibold hover:bg-transparent group">
            Read More
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
