import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaFax, FaEnvelope, FaTwitter, FaFacebookF, FaGoogle, FaGithub, FaWhatsapp } from "react-icons/fa";
import { FiGlobe } from "react-icons/fi";

export default function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <section id="contact" className="py-24 bg-white text-zinc-900 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header with Background Watermark */}
        <div className="relative text-center mb-20 flex flex-col items-center justify-center">
          <span className="absolute text-7xl md:text-9xl font-black text-zinc-100 uppercase tracking-widest select-none pointer-events-none top-1/2 -translate-y-1/2 z-0">
            Contact
          </span>
          <h2 className="relative text-3xl md:text-4xl font-bold text-zinc-900 z-10">
            Get in Touch
            <span className="block w-12 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4">
                Address
              </h3>
              <p className="text-zinc-600 leading-relaxed font-medium">
                Sarkarpara,Baraikandi<br />
               Qutubpur, Sariakandi, Bogra <br />
                Bangladesh
              </p>
            </div>

            {/* Contact Vectors */}
            <div className="space-y-3.5 text-zinc-600 font-medium">
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-emerald-500 text-sm" />
                <span>01404260731</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-emerald-500 text-sm" />
                <span>01635281361</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-emerald-500 text-sm" />
                <a href="mailto:chat@simone.com" className="hover:text-emerald-600 transition-colors">
                  saifdevweb@gmail.com
                </a>
              </div>
            </div>

            {/* Social Icons */}
            {/* <div className="pt-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4">
                Follow Me
              </h3>
              <div className="flex items-center gap-5 text-zinc-500">
                <a href="#" className="hover:text-zinc-900 transition-colors text-lg"><FiGlobe /></a>
                <a href="#" className="hover:text-zinc-900 transition-colors text-lg"><FaTwitter /></a>
                <a href="#" className="hover:text-zinc-900 transition-colors text-lg"><FaFacebookF /></a>
                <a href="#" className="hover:text-zinc-900 transition-colors text-lg"><FaGoogle /></a>
                <a href="#" className="hover:text-zinc-900 transition-colors text-lg"><FaGithub /></a>
              </div>
            </div> */}
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-6">
              Send Us A Note
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Name"
                  required
                  className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all duration-200"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all duration-200"
                />
              </div>
              
              <textarea
                placeholder="Tell us more about your needs........"
                rows="5"
                required
                className="w-full px-5 py-4 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all duration-200 resize-none"
              />

              {/* Centered Submit Button Container */}
              <div className="flex justify-center pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full shadow-md shadow-emerald-500/10 transition-colors duration-200 tracking-wide text-sm"
                >
                  Send Message
                </motion.button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}