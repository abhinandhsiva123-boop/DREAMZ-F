import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, ArrowRight, CheckCircle2, Award, Utensils } from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

interface HeroProps {
  onRequestQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestQuote }) => {
  const { branding } = useBranding();

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-28 overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-xs font-bold text-[#FFD700] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
              <Award className="w-3.5 h-3.5 text-[#FFD700]" />
              <span>Est. 2004 • 20 Years of Crafting Excellence</span>
            </div>

            {/* Main Headline in Syne */}
            <h1 className="font-['Syne'] text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase leading-[0.95]">
              20 Years of <br />
              <span className="text-[#FFD700]">Crafting Excellence.</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg font-bold text-white/90 leading-relaxed max-w-2xl">
              Premium Uniform Manufacturing & Fabric Sourcing for Schools, Hospitals, and Corporate Organizations across Kerala.
            </p>

            {/* Supporting Paragraph */}
            <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-2xl">
              Over two decades of precision tailoring, institutional partnerships, and specialized textile procurement. {branding.name} builds lasting identity through apparel tailored to exact GSM and durability specifications.
            </p>

            {/* CTAs & Action buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onRequestQuote}
                className="px-8 py-4 rounded-xl bg-[#FFD700] hover:bg-[#FFE55C] text-[#111113] font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#FFD700]/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-3 border border-[#FFD700] group"
              >
                <Sparkles className="w-4 h-4 text-[#111113] group-hover:rotate-12 transition-transform" />
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 text-[#111113] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Quick Feature Checklist */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs uppercase font-bold text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
                <span>ISO Quality Fabrics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
                <span>Direct Mill Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
                <span>Kerala-Wide Delivery</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Industrial Studio Frame with Gold Border */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Visual Box with 2px Solid Gold Accent Border */}
            <div className="relative rounded-2xl overflow-hidden p-2 bg-[#1A1A1E] border-2 border-[#FFD700] shadow-2xl group">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80"
                  alt="Executive Chef Coat & Master Culinary Hospitality Uniform"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-95 contrast-[1.05] brightness-[1.02]"
                />
                
                {/* Top Left Feature Badge: Executive Chef Coat */}
                <div className="absolute top-3 left-3 z-20 bg-[#111113]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#FFD700]/70 flex items-center gap-2.5 shadow-2xl">
                  <div className="w-7 h-7 rounded-lg bg-[#FFD700] text-[#111113] flex items-center justify-center font-extrabold shadow-md">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] uppercase font-bold text-[#FFD700] tracking-widest">SIGNATURE FEATURE</p>
                    <p className="text-xs font-extrabold text-white uppercase tracking-wider font-['Syne']">Master Executive Chef Coat</p>
                  </div>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-black/30 opacity-90" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-[#111113]/95 text-white border border-[#FFD700]/40 flex items-center justify-between backdrop-blur-md shadow-2xl">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#FFD700] tracking-widest">4-STAR & 5-STAR HOSPITALITY SPEC</p>
                    <p className="font-['Syne'] text-sm font-extrabold uppercase text-white">Executive Chef Jackets & Staff Attire</p>
                  </div>
                  <span className="hidden xs:inline-block px-2.5 py-1 rounded-md bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-[9px] font-bold uppercase tracking-wider">
                    BioProtect Cotton
                  </span>
                </div>
              </div>

              {/* Floating Badge 1 - Top Right */}
              <div className="absolute -top-4 -right-4 bg-[#18181C] p-3 rounded-xl border border-[#FFD700]/50 shadow-2xl flex items-center gap-3 animate-float hidden sm:flex">
                <div className="w-9 h-9 rounded-lg bg-[#FFD700] flex items-center justify-center text-[#111113] shadow-md">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">100% Guaranteed</p>
                  <p className="text-[9px] font-bold text-[#FFD700] uppercase">Colorfastness & Quality</p>
                </div>
              </div>

              {/* Floating Badge 2 - Bottom Left */}
              <div className="absolute -bottom-6 -left-6 bg-[#18181C] p-3.5 rounded-xl border border-[#FFD700]/50 shadow-2xl flex items-center gap-3 hidden sm:flex">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-[#FFD700] text-[#111113] font-extrabold text-[10px] flex items-center justify-center border-2 border-[#111113]">R</div>
                  <div className="w-7 h-7 rounded-full bg-white text-[#111113] font-extrabold text-[10px] flex items-center justify-center border-2 border-[#111113]">W</div>
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-black font-extrabold text-[10px] flex items-center justify-center border-2 border-[#111113]">K</div>
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">Trusted Partners</p>
                  <p className="text-[9px] font-bold text-emerald-400 uppercase">1,000+ Institutional Clients</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

