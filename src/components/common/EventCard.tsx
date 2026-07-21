import React from "react";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { AMESAEvent } from "@/data/types";

interface EventCardProps {
  event: AMESAEvent;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow duration-300">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            event.type === "Upcoming" ? "bg-primary text-white" : "bg-slate-200 text-slate-600"
          }`}>
            {event.type}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-poppins font-bold mb-3 line-clamp-1 text-text">{event.title}</h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-text-light">
            <Calendar size={16} className="mr-2 text-primary" />
            <span>{new Date(event.date).toLocaleDateString("en-ZA", { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="flex items-start text-sm text-text-light">
            <MapPin size={16} className="mr-2 text-primary mt-1" />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
        </div>
        <p className="text-sm text-text-light line-clamp-2 mb-6">
          {event.description}
        </p>
        <Button variant="outline" className="w-full group/btn">
          {event.type === "Upcoming" ? "Register Now" : "View Details"}
          <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};

export default EventCard;
