import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/mockData';
import { Building2, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export const TrustedBy: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const clientLogos = [
    { name: 'Rajadhani (4 Star Hotel)', code: 'RAJADHANI', category: '4-Star Hotel & Corporate (TVM)' },
    { name: 'Taj Trivandrum', code: 'TAJ TRIVANDRUM', category: 'Luxury 5-Star Hotel (TVM)' },
    { name: 'Estuary Island Poovar', code: 'ESTUARY POOVAR', category: 'Island Resort & Spa (TVM)' },
    { name: 'Gokulam Grand Trivandrum', code: 'GOKULAM GRAND', category: '5-Star Luxury Hotel (TVM)' },
    { name: 'Technopark TVM Corporates', code: 'TECHNOPARK CORP', category: 'IT & Enterprise (TVM)' },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Building2 className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Proven Track Record</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Trusted By <span className="text-[#FFD700]">Leading Organizations</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-3">
            Trusted uniform & fabric sourcing partner for Trivandrum's premier hospitality and corporate institutions, including Rajadhani (4-Star Hotel), Taj Trivandrum, Estuary Poovar Island, Gokulam Grand, and Technopark IT enterprises.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Client Monochrome Cards Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {clientLogos.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="p-5 rounded-xl bg-[#18181C] border border-white/10 shadow-lg flex flex-col items-center justify-center text-center group hover:border-[#FFD700]/50 transition-all"
            >
              <span className="font-['Syne'] font-extrabold tracking-widest text-base text-white group-hover:text-[#FFD700] transition-colors uppercase">
                {client.code}
              </span>
              <span className="text-[10px] font-semibold text-white/40 mt-1 uppercase tracking-wider">
                {client.category}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Slider Box */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={currentTestimonial.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 sm:p-10 rounded-2xl bg-[#18181C] border border-white/10 shadow-2xl relative"
          >
            <Quote className="w-12 h-12 text-[#FFD700]/20 absolute top-6 right-6 pointer-events-none" />

            {/* Rating Stars */}
            <div className="flex items-center gap-1 mb-4">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>

            <blockquote className="text-sm sm:text-base text-white/90 font-medium leading-relaxed italic mb-6">
              "{currentTestimonial.quote}"
            </blockquote>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div>
                <h4 className="font-['Syne'] font-extrabold text-base text-white uppercase">
                  {currentTestimonial.contactPerson}
                </h4>
                <p className="text-xs text-[#FFD700] font-bold">
                  {currentTestimonial.role} — <span className="text-white/80">{currentTestimonial.companyName}</span>
                </p>
                <p className="text-[11px] text-white/50">
                  {currentTestimonial.location}
                </p>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-lg bg-black/60 border border-white/10 hover:border-[#FFD700] hover:text-[#FFD700] text-white transition-all"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-lg bg-black/60 border border-white/10 hover:border-[#FFD700] hover:text-[#FFD700] text-white transition-all"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

