import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/mockData';
import { 
  Award, 
  Coins, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Headphones, 
  Eye, 
  Scissors, 
  Handshake,
  CheckCircle 
} from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

export const WhyChooseUs: React.FC = () => {
  const { branding } = useBranding();

  const getIcon = (id: string) => {
    switch (id) {
      case 'experience': return <Award className="w-5 h-5 text-[#FFD700]" />;
      case 'pricing': return <Coins className="w-5 h-5 text-[#FFD700]" />;
      case 'quality': return <ShieldCheck className="w-5 h-5 text-[#FFD700]" />;
      case 'customization': return <Sparkles className="w-5 h-5 text-[#FFD700]" />;
      case 'fabric-sourcing': return <Layers className="w-5 h-5 text-[#FFD700]" />;
      case 'support': return <Headphones className="w-5 h-5 text-[#FFD700]" />;
      case 'detail': return <Eye className="w-5 h-5 text-[#FFD700]" />;
      case 'craftsmanship': return <Scissors className="w-5 h-5 text-[#FFD700]" />;
      case 'relationships': return <Handshake className="w-5 h-5 text-[#FFD700]" />;
      default: return <CheckCircle className="w-5 h-5 text-[#FFD700]" />;
    }
  };

  return (
    <section className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>The Advantage</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Why Choose <span className="text-[#FFD700]">{branding.name}</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-3">
            Nine key pillars that make us premier institutional uniform & fabric sourcing partner.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* 9 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-[#18181C] p-6 rounded-2xl border border-white/10 hover:border-[#FFD700]/50 shadow-xl flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-black/60 border border-[#FFD700]/30 text-[#FFD700]">
                    {getIcon(item.id)}
                  </div>
                  <span className="font-['Syne'] text-xs font-extrabold text-[#FFD700]">0{index + 1}</span>
                </div>

                <h3 className="font-['Syne'] text-lg font-extrabold text-white uppercase group-hover:text-[#FFD700] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-bold text-[#FFD700] uppercase">
                <CheckCircle className="w-3.5 h-3.5 text-[#FFD700]" />
                <span>Verified Quality Standard</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

