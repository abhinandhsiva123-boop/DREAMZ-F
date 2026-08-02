import React, { useState, useEffect } from 'react';
import { Shield, MessageSquare, Menu, X, ArrowRight, Sparkles, Crown, Scissors, Gem, Building2 } from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

interface NavbarProps {
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestQuote }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { branding } = useBranding();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['home', 'about', 'services', 'fabrics', 'industries', 'process', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Fabrics', href: '#fabrics', id: 'fabrics' },
    { name: 'Industries', href: '#industries', id: 'industries' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const renderLogoIcon = () => {
    if (branding.logoUrl) {
      return (
        <img
          src={branding.logoUrl}
          alt={branding.name}
          className="w-10 h-10 object-contain rounded-lg bg-black/40 border border-[#FFD700]/30"
        />
      );
    }

    return (
      <div className="w-10 h-10 rounded-xl bg-[#1A1A1E] border border-[#FFD700]/40 flex items-center justify-center text-[#FFD700] shadow-md shadow-black/40 group-hover:scale-105 transition-transform">
        {branding.logoIcon === 'Crown' && <Crown className="w-5 h-5" />}
        {branding.logoIcon === 'Scissors' && <Scissors className="w-5 h-5" />}
        {branding.logoIcon === 'Gem' && <Gem className="w-5 h-5" />}
        {branding.logoIcon === 'Building' && <Building2 className="w-5 h-5" />}
        {(!branding.logoIcon || branding.logoIcon === 'Shield') && <Shield className="w-5 h-5" />}
      </div>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-8 pt-3 pb-3">
      <nav 
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 px-4 sm:px-6 py-3 flex items-center justify-between font-['Space_Mono',monospace] ${
          scrolled 
            ? 'glass-nav shadow-2xl border border-white/10 bg-[#111113]/90' 
            : 'bg-[#18181C]/80 backdrop-blur-md border border-white/10 shadow-lg'
        }`}
      >
        {/* Logo & Brand Info */}
        <div className="flex items-center gap-3">
          <a href="#home" className="flex items-center gap-3 group">
            {renderLogoIcon()}
            <div className="flex flex-col">
              <span className="font-['Syne'] font-extrabold text-xl leading-tight tracking-tight text-white group-hover:text-[#FFD700] transition-colors uppercase">
                {branding.name}
              </span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-[#FFD700] -mt-0.5">
                {branding.tagline}
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 bg-[#111113]/80 p-1.5 rounded-full border border-white/10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FFD700] text-[#111113] shadow-md'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href="https://wa.me/919488467632?text=Hello,%20I%20would%20like%20to%20inquire%20about%20uniform%20manufacturing."
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 transition-all duration-200 flex items-center justify-center"
            title="WhatsApp Quick Contact"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          <button
            onClick={onRequestQuote}
            className="px-4 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFE55C] text-[#111113] text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#FFD700]/10 hover:scale-[1.02] transition-all duration-200 flex items-center gap-2 border border-[#FFD700]/50"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#111113]" />
            <span>Request Quote</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-white/10 text-white hover:text-[#FFD700] border border-white/10"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto glass-card rounded-2xl p-5 border border-white/20 shadow-2xl animate-in fade-in duration-200 font-['Space_Mono',monospace]">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#FFD700] text-[#111113]'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2 mt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full py-3 rounded-xl bg-[#FFD700] text-[#111113] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#FFD700]/20"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 text-[#111113]" />
              </button>

              <a
                href="https://wa.me/919488467632"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-emerald-500/30"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

