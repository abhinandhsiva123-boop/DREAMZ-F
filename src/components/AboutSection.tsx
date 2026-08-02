import React from 'react';
import { motion } from 'motion/react';
import { Award, Compass, ShieldCheck, HeartHandshake, CheckCircle } from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

export const AboutSection: React.FC = () => {
  const { branding } = useBranding();

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Award className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Legacy & Heritage</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            About <span className="text-[#FFD700]">{branding.name}</span>
          </h2>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Story & Details */}
          <motion.div 
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-4 text-white/80 leading-relaxed text-sm sm:text-base">
              <p className="font-bold text-[#FFD700] text-lg uppercase">
                {branding.name} HAS BUILT A REPUTATION FOR QUALITY, RELIABILITY, AND CUSTOMER SATISFACTION OVER THE PAST TWENTY YEARS.
              </p>
              <p>
                We specialize in manufacturing premium uniforms and sourcing fabrics based on each client's unique specifications. From educational institutions and hospitals to corporate organizations, we work closely with every customer to deliver products that reflect professionalism, durability, and comfort.
              </p>
              <p>
                Every project is approached with precision, attention to detail, and a commitment to excellence. Whether you require bespoke executive chef coats & hospitality uniforms, antimicrobial medical scrubs, or rugged school uniforms, our team delivers unmatched textile performance.
              </p>
            </div>

            {/* Core Values / Commitments Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#18181C] border border-white/10 flex flex-col items-start gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FFD700]/10 text-[#FFD700] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4 text-[#FFD700]" />
                </div>
                <h4 className="font-['Syne'] font-extrabold text-xs text-white uppercase tracking-wider">Uncompromising Quality</h4>
                <p className="text-[11px] text-white/50">Inspected at every stage</p>
              </div>

              <div className="p-4 rounded-xl bg-[#18181C] border border-white/10 flex flex-col items-start gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FFD700]/10 text-[#FFD700] flex items-center justify-center font-bold">
                  <HeartHandshake className="w-4 h-4 text-[#FFD700]" />
                </div>
                <h4 className="font-['Syne'] font-extrabold text-xs text-white uppercase tracking-wider">20-Year Trust</h4>
                <p className="text-[11px] text-white/50">Long-term institutional partners</p>
              </div>

              <div className="p-4 rounded-xl bg-[#18181C] border border-white/10 flex flex-col items-start gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FFD700]/10 text-[#FFD700] flex items-center justify-center font-bold">
                  <Compass className="w-4 h-4 text-[#FFD700]" />
                </div>
                <h4 className="font-['Syne'] font-extrabold text-xs text-white uppercase tracking-wider">Custom Sourcing</h4>
                <p className="text-[11px] text-white/50">Tailored to client specs</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mission Card & Highlight Image */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Mission Statement Gold Card */}
            <div className="p-8 rounded-2xl bg-[#18181C] border-2 border-[#FFD700] shadow-2xl relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-[#FFD700] text-[#111113] shadow-md">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">OUR MISSION</h3>
                  <p className="font-['Syne'] text-base font-extrabold uppercase text-white">Dedicated to Excellence</p>
                </div>
              </div>

              <blockquote className="text-xs sm:text-sm font-semibold text-white/90 leading-relaxed italic relative z-10">
                "To deliver high-quality uniforms and reliable fabric solutions tailored to every client's unique requirements, combining 20 years of industry expertise with exceptional craftsmanship, competitive pricing, and dependable service."
              </blockquote>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#FFD700]">
                <span>{branding.name}</span>
                <span>EST. 2004</span>
              </div>
            </div>

            {/* Workshop Craftsmanship Feature Image */}
            <div className="rounded-2xl overflow-hidden bg-[#18181C] p-2 border border-white/10 shadow-lg">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
                  alt="Precision Tailoring & Textile Craftsmanship"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs font-bold text-white uppercase flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#FFD700]" />
                    In-house precision cutting, stitching & quality studio
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

