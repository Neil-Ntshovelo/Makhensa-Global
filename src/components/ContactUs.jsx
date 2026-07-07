import React, { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaWhatsapp,
  FaLinkedin,
  FaPhone,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Contact from "../assets/contact.avif";
import { useLocation } from "react-router-dom";

const ContactUs = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const prefillMessage = location?.state?.prefillMessage;
    if (!prefillMessage || submitted) return;
    setFormData((prev) => {
      if (prev.message) return prev;
      return { ...prev, message: prefillMessage };
    });
  }, [location?.state, submitted]);

  return (
    <div className="bg-white selection:bg-[#002147] selection:text-white">
      {/* HERO SECTION - Institutional Presence */}
      <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden border-b border-[#E5E4E2]">
        <img
          src={Contact}
          alt="Contact Us"
          className="absolute w-full h-full object-cover grayscale brightness-[0.2] contrast-125"
        />
        <div className="relative text-center max-w-5xl px-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] tracking-tight">
              Connect With Our <br /> <span className="italic font-normal">Administration</span>.
            </h1>
            <p className="text-white/60 mt-6 sm:mt-8 text-base sm:text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
              Our administrative team is prepared to assist with global inquiries regarding our 
              ICT curricula, professional certification programs, and strategic technology solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CONTENT - Swiss Grid Inspired */}
      <section className="max-w-7xl mx-auto px-6 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-start">
          
          {/* INFO COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-16 lg:space-y-20"
          >
            <div>
              <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 mb-6 lg:mb-8">
                Official Inquiries
              </h3>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#002147] mb-8 lg:mb-10 leading-[1.1] tracking-tight">
                Institutional <br /> <span className="italic font-normal">Global</span> Presence.
              </h2>
              <p className="text-[#343434] text-lg leading-relaxed opacity-70 max-w-md font-sans">
                For corporate partnerships, enrollment details, or general information, 
                please reach out through our official institutional channels.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex items-start gap-8 border-b border-[#E5E4E2] pb-10 group">
                <FaEnvelope className="text-[#002147] text-xl mt-1 opacity-20 group-hover:opacity-100 transition-opacity" />
                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase font-black text-[#002147] mb-3">Electronic Mail</h4>
                  <p className="text-sm text-[#343434] font-medium tracking-tight">admin@makhensaglobalictservice.com</p>
                </div>
              </div>

              <div className="flex items-start gap-8 border-b border-[#E5E4E2] pb-10 group">
                <FaPhone className="text-[#002147] text-xl mt-1 opacity-20 group-hover:opacity-100 transition-opacity" />
                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase font-black text-[#002147] mb-3">Administrative Line</h4>
                  <p className="text-sm text-[#343434] font-medium tracking-tight">010 023 4034</p>
                </div>
              </div>

              <div className="flex items-start gap-8 border-b border-[#E5E4E2] pb-10 group">
                <FaMapMarkerAlt className="text-[#002147] text-xl mt-1 opacity-20 group-hover:opacity-100 transition-opacity" />
                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase font-black text-[#002147] mb-3">Global Headquarters</h4>
                  <p className="text-sm text-[#343434] leading-relaxed font-medium tracking-tight">
                    Office 04 Makhensa Global ICT Services, Malamulele, SA <br />
                    Uni Park Building, Nobel St, Brandwag, Bloemfontein <br />
                    58-60 Landros Mare Street, Polokwane
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-10 text-2xl text-[#002147] opacity-20 border-t border-[#E5E4E2] pt-12">
              <a href="https://facebook.com" className="hover:opacity-100 transition-all duration-300"><FaFacebook /></a>
              <a href="https://wa.me/0818331003" className="hover:opacity-100 transition-all duration-300"><FaWhatsapp /></a>
              <a href="https://linkedin.com" className="hover:opacity-100 transition-all duration-300"><FaLinkedin /></a>
            </div>
          </motion.div>

          {/* FORM COLUMN - Minimalist Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#F4F0EC]/40 p-8 sm:p-10 lg:p-20 border border-[#E5E4E2] relative"
          >
            <h3 className="text-2xl md:text-3xl font-serif text-[#002147] mb-8 lg:mb-12 tracking-tight">Administrative Inquiry</h3>

            {submitted ? (
              <div className="py-24 text-center">
                <p className="text-[#002147] font-serif text-3xl italic mb-4">Inquiry Received.</p>
                <p className="text-xs tracking-widest uppercase font-bold text-gray-400">Our office will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-3">
                  <label className="text-[9px] tracking-[0.4em] uppercase font-black text-gray-400">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#E5E4E2] py-4 focus:outline-none focus:border-[#002147] transition-colors font-sans text-sm font-medium"
                  />
                  {errors.name && <p className="text-red-500 text-[9px] tracking-widest uppercase font-bold mt-2">{errors.name}</p>}
                </div>

                <div className="space-y-3">
                  <label className="text-[9px] tracking-[0.4em] uppercase font-black text-gray-400">Institutional Email</label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#E5E4E2] py-4 focus:outline-none focus:border-[#002147] transition-colors font-sans text-sm font-medium"
                  />
                  {errors.email && <p className="text-red-500 text-[9px] tracking-widest uppercase font-bold mt-2">{errors.email}</p>}
                </div>

                <div className="space-y-3">
                  <label className="text-[9px] tracking-[0.4em] uppercase font-black text-gray-400">Nature of Inquiry</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#E5E4E2] py-4 focus:outline-none focus:border-[#002147] transition-colors font-sans text-sm font-medium resize-none leading-relaxed"
                  />
                  {errors.message && <p className="text-red-500 text-[9px] tracking-widest uppercase font-bold mt-2">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#002147] text-white py-6 text-[10px] tracking-[0.4em] uppercase font-black hover:bg-[#002147]/95 transition-all shadow-2xl disabled:opacity-50 mt-8"
                >
                  {loading ? "Processing Submission..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </section>

      {/* GEOGRAPHIC LOCATION SECTION */}
      <section className="px-6 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto border border-[#E5E4E2] p-2 bg-[#F4F0EC]/20">
          <div className="h-[500px] w-full bg-gray-100 overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              src="https://maps.google.com/maps?width=100%&height=400&hl=en&q=Makhensa%20Global%20&ll=-23.0004206,30.6912809&z=14&ie=UTF8&iwloc=B&output=embed"
              className="grayscale brightness-110 contrast-125 opacity-70"
              title="Institutional Geographic Location"
              style={{ filter: 'grayscale(100%)' }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
