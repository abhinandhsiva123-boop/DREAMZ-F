import React, { useState } from 'react';
import { motion } from 'motion/react';
import { INDUSTRIES_DATA } from '../data/mockData';
import { IndustryItem } from '../types';
import { Briefcase, HeartPulse, GraduationCap, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface IndustriesSectionProps {
  onRequestQuote: () => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onRequestQuote }) => {
  const [activeTab, setActiveTab] = useState<string>('corporate');

  const getIcon = (id: string) => {
    switch (id) {
      case 'corporate': return <Briefcase className="w-5 h-5" />;
      case 'healthcare': return <HeartPulse className="w-5 h-5" />;
      case 'education': return <GraduationCap className="w-5 h-5" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  const currentIndustry = INDUSTRIES_DATA.find(i => i.id === activeTab) || INDUSTRIES_DATA[0];

  return (
    <section id="industries" className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Briefcase className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Tailored Expertise</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Industries We <span className="text-[#FFD700]">Serve</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-3">
            Specialized uniform lines engineered to meet the unique operational and aesthetic requirements of every sector.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {INDUSTRIES_DATA.map((ind) => {
            const isActive = activeTab === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase transition-all duration-300 flex items-center gap-3 border ${
                  isActive
                    ? 'bg-[#FFD700] text-[#111113] border-[#FFD700] shadow-lg scale-105'
                    : 'bg-[#18181C] text-white/80 border-white/10 hover:border-[#FFD700]/50 hover:text-white'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isActive ? 'bg-[#111113] text-[#FFD700]' : 'text-[#FFD700]'}`}>
                  {getIcon(ind.id)}
                </div>
                <span>{ind.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Card Display */}
        <motion.div
          key={currentIndustry.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#18181C] rounded-2xl p-6 sm:p-10 border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Industry Image */}
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
            <img
              src={currentIndustry.image}
              alt={currentIndustry.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
            
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFD700]">
                SPECIALIZED UNIFORM LINE
              </span>
              <h3 className="font-['Syne'] text-xl font-extrabold uppercase">{currentIndustry.title}</h3>
            </div>
          </div>

          {/* Industry Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold text-[#FFD700] tracking-wider uppercase mb-1">
                SECTOR BLUEPRINT
              </p>
              <h3 className="font-['Syne'] text-2xl sm:text-4xl font-extrabold text-white uppercase">
                {currentIndustry.title}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#FFD700] mt-1">
                {currentIndustry.tagline}
              </p>
              <p className="text-xs sm:text-sm text-white/70 mt-3 leading-relaxed">
                {currentIndustry.description}
              </p>
            </div>

            {/* Key Features */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Key Sector Features & Standards:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentIndustry.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-white/80 bg-[#111113] p-2.5 rounded-lg border border-white/10">
                    <ShieldCheck className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Fabrics */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-bold text-white uppercase">Popular Fabrics:</span>
              {currentIndustry.popularFabrics.map((fab, i) => (
                <span key={i} className="px-3 py-1 rounded-md bg-white/5 text-[#FFD700] text-xs font-bold border border-white/10">
                  {fab}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={onRequestQuote}
                className="px-6 py-3 rounded-xl bg-[#FFD700] text-[#111113] text-xs font-bold uppercase hover:bg-white transition-all flex items-center gap-2 shadow-md"
              >
                <span>Request {currentIndustry.title} Quotation</span>
                <ArrowRight className="w-4 h-4 text-[#111113]" />
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

