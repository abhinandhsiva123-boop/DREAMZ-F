import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/mockData';
import { 
  MessageSquare,
  PhoneCall, 
  ClipboardList, 
  Palette, 
  FileCheck, 
  Factory, 
  Truck,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface ProcessSectionProps {
  onRequestQuote: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onRequestQuote }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquarePhone': return <PhoneCall className="w-5 h-5 text-[#FFD700]" />;
      case 'ClipboardList': return <ClipboardList className="w-5 h-5 text-[#FFD700]" />;
      case 'Palette': return <Palette className="w-5 h-5 text-[#FFD700]" />;
      case 'FileCheck': return <FileCheck className="w-5 h-5 text-[#FFD700]" />;
      case 'Factory': return <Factory className="w-5 h-5 text-[#FFD700]" />;
      case 'Truck': return <Truck className="w-5 h-5 text-[#FFD700]" />;
      default: return <CheckCircle2 className="w-5 h-5 text-[#FFD700]" />;
    }
  };

  return (
    <section id="process" className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Factory className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Seamless Execution</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Our 6-Step <span className="text-[#FFD700]">Production Process</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-3">
            A structured, transparent workflow designed for stress-free institutional ordering from inquiry to delivery.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((proc, index) => (
            <motion.div
              key={proc.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-[#18181C] p-6 rounded-2xl border border-white/10 hover:border-[#FFD700]/50 shadow-xl flex flex-col justify-between group relative overflow-hidden transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-black/60 text-[#FFD700] flex items-center justify-center border border-[#FFD700]/30">
                    {getIcon(proc.iconName)}
                  </div>
                  <span className="font-['Syne'] text-3xl font-extrabold text-[#FFD700]">
                    {proc.step}
                  </span>
                </div>

                <h3 className="font-['Syne'] text-xl font-extrabold text-white uppercase group-hover:text-[#FFD700] transition-colors mb-2">
                  {proc.title}
                </h3>

                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  {proc.description}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-white/10">
                  {proc.details.map((dt, i) => (
                    <li key={i} className="flex items-center gap-2 text-[11px] font-medium text-white/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                      <span>{dt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3 text-right">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                  STEP {proc.step} OF 06
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process CTA Footer */}
        <div className="mt-12 text-center">
          <button
            onClick={onRequestQuote}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#FFD700] text-[#111113] font-bold text-xs uppercase shadow-xl hover:bg-white transition-all"
          >
            <span>Start Step 01: Request a Free Quote</span>
            <ArrowRight className="w-4 h-4 text-[#111113]" />
          </button>
        </div>

      </div>
    </section>
  );
};

