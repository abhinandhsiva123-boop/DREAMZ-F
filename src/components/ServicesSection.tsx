import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import { 
  Scissors, 
  Layers, 
  Boxes, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  ShieldCheck,
  Send
} from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

interface ServicesSectionProps {
  onRequestQuote: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRequestQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const { branding } = useBranding();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scissors': return <Scissors className="w-5 h-5 text-[#FFD700]" />;
      case 'Layers': return <Layers className="w-5 h-5 text-[#FFD700]" />;
      case 'Boxes': return <Boxes className="w-5 h-5 text-[#FFD700]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#FFD700]" />;
      default: return <Scissors className="w-5 h-5 text-[#FFD700]" />;
    }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Scissors className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>End-to-End Capabilities</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Our Core <span className="text-[#FFD700]">Institutional Services</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-3">
            Comprehensive uniform manufacturing and fabric sourcing solutions tailored for schools, hospitals, and corporate organizations.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#18181C] p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-[#FFD700]/50 shadow-xl flex flex-col justify-between group relative overflow-hidden transition-all"
            >
              {/* Image & Header */}
              <div>
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-6 border border-white/10">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-lg bg-[#111113]/90 border border-[#FFD700]/40 text-[#FFD700]">
                    {getIcon(service.iconName)}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-['Syne'] text-xl sm:text-2xl font-extrabold text-white uppercase tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-white/70 text-xs leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Key Features Pill List */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-white/80 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs uppercase font-bold text-[#FFD700] hover:text-white flex items-center gap-1.5 group/btn"
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FFD700] group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onRequestQuote}
                  className="px-4 py-2 rounded-lg bg-[#FFD700] text-[#111113] text-xs font-bold uppercase hover:bg-white shadow-sm transition-all"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#18181C] max-w-2xl w-full rounded-2xl p-6 sm:p-8 border border-[#FFD700]/40 shadow-2xl relative max-h-[90vh] overflow-y-auto text-[#F8F7F4]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#FFD700] text-[#111113]">
                  {getIcon(selectedService.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFD700]">
                    {branding.name} OVERVIEW
                  </span>
                  <h3 className="font-['Syne'] text-2xl font-extrabold text-white uppercase">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden aspect-[16/9] mb-6 border border-white/10">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-6">
                {selectedService.description} Our 20 years of experience guarantees seamless production workflows, strict fabric quality audits, and custom branding tailored to your institutional guidelines.
              </p>

              <div className="bg-[#111113] p-4 rounded-xl border border-white/10 mb-6">
                <h4 className="text-xs font-bold text-[#FFD700] uppercase tracking-wider mb-3">
                  Key Deliverables & Specifications
                </h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-white/80">
                      <ShieldCheck className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onRequestQuote();
                  }}
                  className="flex-1 py-3 rounded-xl bg-[#FFD700] text-[#111113] font-bold text-xs uppercase shadow-md flex items-center justify-center gap-2 hover:bg-white transition-colors"
                >
                  <Send className="w-4 h-4 text-[#111113]" />
                  <span>Request Quote for {selectedService.title}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

