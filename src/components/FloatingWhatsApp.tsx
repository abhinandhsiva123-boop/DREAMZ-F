import React from 'react';
import { MessageSquare } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/919488467632?text=Hello%20Dreamz%20Fabrics%20%26%20Garments,%20I%20would%20like%20to%20inquire%20about%20uniforms%20and%20fabric%20sourcing."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 p-3.5 sm:p-4 rounded-2xl bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40 hover:bg-emerald-600 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2.5 border border-white/30 group"
      title="Chat with Dreamz Fabrics & Garments on WhatsApp"
    >
      <MessageSquare className="w-6 h-6 animate-pulse" />
      <span className="hidden sm:inline font-bold text-xs tracking-wide">
        WhatsApp Desk
      </span>
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#C9A227] rounded-full ring-2 ring-white animate-ping" />
    </a>
  );
};
