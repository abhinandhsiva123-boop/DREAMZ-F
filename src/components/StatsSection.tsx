import React from 'react';
import { motion } from 'motion/react';
import { STATS_DATA } from '../data/mockData';
import { Award, CheckCircle2, ShieldCheck, Building2 } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#FFD700]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#FFD700]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#FFD700]" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-[#FFD700]" />;
      default:
        return <Award className="w-5 h-5 text-[#FFD700]" />;
    }
  };

  return (
    <section className="py-10 relative z-20 border-y border-white/10 bg-[#141417] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[#18181C] p-6 rounded-xl border border-white/10 border-l-2 border-l-[#FFD700] flex flex-col justify-between relative overflow-hidden group hover:border-[#FFD700]/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-black/40 border border-[#FFD700]/30 text-[#FFD700]">
                  {getIcon(stat.iconName)}
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">
                  METRIC 0{index + 1}
                </span>
              </div>

              <div>
                <h3 className="text-4xl sm:text-5xl font-extrabold text-[#FFD700] tracking-tight font-['Syne'] mb-1">
                  {stat.number}
                </h3>
                <p className="text-xs uppercase font-bold text-white tracking-wider">
                  {stat.label}
                </p>
                <p className="text-[11px] text-white/50 mt-1 line-clamp-2">
                  {stat.subtitle}
                </p>
              </div>

              {/* Bottom Subtle Line */}
              <div className="w-full h-0.5 bg-[#FFD700]/30 rounded-full mt-4 group-hover:bg-[#FFD700] transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

