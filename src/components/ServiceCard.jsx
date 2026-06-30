import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ServiceCard = ({ title, image, icon: Icon, description, onReadMore, id }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="flex flex-col border-t border-[#E5E4E2] pt-12 pb-16 group transition-all duration-500"
    >
      {/* Editorial Thumbnail or Icon */}
      {image ? (
        <div className="mb-10 relative overflow-hidden bg-gray-100 border border-[#E5E4E2]">
          <div className="aspect-[3/2]">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover grayscale brightness-110 contrast-125 group-hover:scale-110 transition-transform duration-1000"
            />
          </div>
          <div className="absolute inset-0 bg-[#002147]/10 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-multiply"></div>
        </div>
      ) : Icon ? (
        <div className="mb-10 flex items-center justify-center h-24 w-24 bg-[#F4F0EC] border border-[#E5E4E2]">
          <Icon className="text-[#002147] text-4xl opacity-40 group-hover:opacity-100 transition-all duration-500" />
        </div>
      ) : null}

      {/* Header: Institutional Typography */}
      <div className="flex justify-between items-start mb-8">
        <h3 className="text-3xl lg:text-4xl font-serif text-[#002147] leading-[1.1] tracking-tight group-hover:italic transition-all duration-500">
          {title}
        </h3>
      </div>

      {/* Body: Graphite Serif/Sans Blend */}
      <p className="text-[#343434] text-lg leading-relaxed mb-12 flex-1 font-sans opacity-60 group-hover:opacity-100 transition-opacity duration-500">
        {description}
      </p>

      {/* Footer: Authoritative Link */}
      <button
        onClick={() => onReadMore(id)}
        aria-label={`Read more about ${title}`}
        className="group/btn flex items-center gap-4 text-[#002147] text-[10px] tracking-[0.4em] uppercase font-black w-fit"
      >
        <span className="border-b-2 border-transparent group-hover/btn:border-[#002147] transition-all pb-1">
          Explore Curricula
        </span>
        <ArrowRight size={16} className="transform group-hover/btn:translate-x-2 transition-transform" />
      </button>
    </motion.div>
  );
};

ServiceCard.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string,
  icon: PropTypes.elementType,
  description: PropTypes.string.isRequired,
  onReadMore: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
};

export default ServiceCard;
