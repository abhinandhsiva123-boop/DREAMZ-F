import React from 'react';
import { Shield, Instagram, MessageSquare, Phone, ArrowUp } from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

export const Footer: React.FC = () => {
  const { branding } = useBranding();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#18181C] text-[#F8F7F4] pt-16 pb-12 relative overflow-hidden border-t border-white/10 font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {branding.logoUrl ? (
                <img
                  src={branding.logoUrl}
                  alt={branding.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain rounded"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-black/60 flex items-center justify-center text-[#FFD700] border border-[#FFD700]/30">
                  <Shield className="w-5 h-5" />
                </div>
              )}
              <div>
                <span className="font-['Syne'] font-extrabold text-xl tracking-tight block uppercase text-white">
                  {branding.name}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#FFD700] font-semibold block">
                  {branding.tagline}
                </span>
              </div>
            </div>

            <p className="text-white/70 text-xs leading-relaxed max-w-sm">
              20 Years of Crafting Excellence. Premium uniform manufacturing and fabric sourcing for schools, hospitals, and corporate organizations.
            </p>

            <div className="text-xs text-[#FFD700] font-bold">
              TRUSTED INSTITUTIONAL PARTNER
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-['Syne'] font-extrabold text-xs uppercase tracking-widest text-[#FFD700]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#home" className="hover:text-[#FFD700] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#FFD700] transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-[#FFD700] transition-colors">Services</a></li>
              <li><a href="#fabrics" className="hover:text-[#FFD700] transition-colors">Fabric Catalog</a></li>
              <li><a href="#industries" className="hover:text-[#FFD700] transition-colors">Industries We Serve</a></li>
              <li><a href="#process" className="hover:text-[#FFD700] transition-colors">Process Roadmap</a></li>
              <li><a href="#contact" className="hover:text-[#FFD700] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Social Icons & Direct Connect */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-['Syne'] font-extrabold text-xs uppercase tracking-widest text-[#FFD700]">
              Connect With Us
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/dreamzuniforms"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-black/40 hover:bg-[#FFD700] hover:text-[#111113] transition-all text-white border border-white/10"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://wa.me/919488467632"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-black/40 hover:bg-emerald-500 hover:text-white transition-all text-white border border-white/10"
                title="WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>

              <a
                href="tel:+919488467632"
                className="p-3 rounded-lg bg-black/40 hover:bg-white hover:text-[#111113] transition-all text-white border border-white/10"
                title="Phone Call"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>

            <p className="text-xs text-white/60">
              Direct Sales Line: <span className="text-[#FFD700] font-mono">+91 94884 67632</span>
            </p>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {branding.name}. All Rights Reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-[#FFD700] hover:text-[#111113] text-white transition-colors flex items-center gap-1.5 uppercase font-bold text-[10px]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

