import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FABRIC_CATALOG } from '../data/mockData';
import { FabricSwatch } from '../types';
import { Layers, ShieldCheck, Sparkles, SlidersHorizontal, Check, ArrowRight } from 'lucide-react';

interface FabricShowcaseProps {
  onRequestQuote: (fabricName?: string) => void;
}

export const FabricShowcase: React.FC<FabricShowcaseProps> = ({ onRequestQuote }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Corporate & Executive', 'Healthcare & Labs', 'Education & Workwear', 'Corporate Shirts'];

  const filteredFabrics = activeCategory === 'All' 
    ? FABRIC_CATALOG 
    : FABRIC_CATALOG.filter(f => f.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section id="fabrics" className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Layers className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Fabric Science & Sourcing</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Premium <span className="text-[#FFD700]">Fabric Swatch Catalog</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-3">
            Inspect our certified institutional textiles engineered for breathability, colorfastness, and long-term durability.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-[#FFD700] text-[#111113] border-[#FFD700]'
                  : 'bg-[#18181C] text-white/70 border-white/10 hover:border-[#FFD700]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Fabric Swatch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredFabrics.map((swatch, index) => (
            <motion.div
              key={swatch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[#18181C] p-6 rounded-2xl border border-white/10 hover:border-[#FFD700]/50 shadow-xl flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
                  {/* Swatch Texture Preview */}
                  <div className="sm:col-span-5 relative aspect-square rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={swatch.image}
                      alt={swatch.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-black/80 text-[#FFD700] text-[10px] font-bold border border-[#FFD700]/30">
                      {swatch.gsm} GSM
                    </div>
                  </div>

                  {/* Swatch Details */}
                  <div className="sm:col-span-7 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFD700]">
                      {swatch.category}
                    </span>
                    <h3 className="font-['Syne'] text-xl font-extrabold text-white uppercase group-hover:text-[#FFD700] transition-colors">
                      {swatch.name}
                    </h3>

                    <div className="space-y-1 text-xs text-white/70 pt-1">
                      <p><span className="font-bold text-white">Composition:</span> {swatch.composition}</p>
                      <p><span className="font-bold text-white">Weave:</span> {swatch.weave}</p>
                      <p><span className="font-bold text-white">Ventilation:</span> {swatch.breathability}</p>
                    </div>

                    {/* Score Bar */}
                    <div className="pt-2">
                      <div className="flex items-center justify-between text-[10px] font-bold text-white/80 uppercase mb-1">
                        <span>Durability Index</span>
                        <span className="text-[#FFD700]">{swatch.durabilityScore}/10</span>
                      </div>
                      <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/10">
                        <div 
                          className="h-full bg-[#FFD700] rounded-full"
                          style={{ width: `${swatch.durabilityScore * 10}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color Options Swatches */}
                <div className="bg-[#111113] p-3 rounded-xl border border-white/10 mb-4">
                  <span className="text-[10px] font-bold text-[#FFD700] uppercase tracking-wider block mb-1.5">
                    Popular Shades & Dyes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {swatch.colorOptions.map((col, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md bg-white/5 text-white/80 text-[10px] font-medium border border-white/10">
                        {col}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Applications */}
                <div className="text-xs text-white/70 space-y-1 mb-4">
                  <span className="font-bold text-[#FFD700]">Recommended for: </span>
                  {swatch.recommendedFor.join(', ')}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onRequestQuote(swatch.name)}
                className="w-full py-2.5 rounded-xl bg-[#FFD700] text-[#111113] text-xs font-bold uppercase shadow-sm hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                <span>Request Swatch Sample Kit</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#111113]" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
