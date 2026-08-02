import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Phone, 
  Instagram, 
  Sparkles, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  ShieldCheck 
} from 'lucide-react';
import { useBranding } from '../context/BrandingContext';

interface ContactSectionProps {
  onRequestQuote: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onRequestQuote }) => {
  const { branding } = useBranding();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    org: '',
    phone: '',
    email: '',
    serviceType: 'Uniform Manufacturing',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#18181C] border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold tracking-wider uppercase mb-3">
            <Mail className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Direct Communication</span>
          </div>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            Let's Build Something <span className="text-[#FFD700]">Professional Together</span>
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-4 leading-relaxed">
            Whether you're looking for customized uniforms or reliable fabric sourcing, we're ready to help bring your requirements to life.
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Action Buttons Hub */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          
          {/* 1. Request Quote */}
          <button
            onClick={onRequestQuote}
            className="p-5 rounded-2xl bg-[#18181C] border border-white/10 hover:border-[#FFD700]/50 shadow-lg flex items-center gap-4 group text-left transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FFD700] text-[#111113] flex items-center justify-center shadow-md font-bold">
              <Sparkles className="w-6 h-6 text-[#111113]" />
            </div>
            <div>
              <h4 className="font-['Syne'] font-extrabold text-sm text-white uppercase group-hover:text-[#FFD700] transition-colors">
                Request Quote
              </h4>
              <p className="text-[11px] text-white/50">Configure custom order</p>
            </div>
          </button>

          {/* 2. WhatsApp */}
          <a
            href="https://wa.me/919488467632?text=Hello,%20I%20want%20to%20discuss%20uniform%20sourcing."
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-[#18181C] border border-white/10 hover:border-emerald-500/50 shadow-lg flex items-center gap-4 group text-left transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-['Syne'] font-extrabold text-sm text-white uppercase group-hover:text-emerald-400 transition-colors">
                WhatsApp Chat
              </h4>
              <p className="text-[11px] text-emerald-400 font-bold">Instant response</p>
            </div>
          </a>

          {/* 3. Call Now */}
          <a
            href="tel:+919488467632"
            className="p-5 rounded-2xl bg-[#18181C] border border-white/10 hover:border-[#FFD700]/50 shadow-lg flex items-center gap-4 group text-left transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30 flex items-center justify-center shadow-md">
              <Phone className="w-6 h-6 text-[#FFD700]" />
            </div>
            <div>
              <h4 className="font-['Syne'] font-extrabold text-sm text-white uppercase group-hover:text-[#FFD700] transition-colors">
                Call Now
              </h4>
              <p className="text-[11px] text-white/50">+91 94884 67632</p>
            </div>
          </a>

          {/* 4. Instagram */}
          <a
            href="https://instagram.com/dreamzuniforms"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-[#18181C] border border-white/10 hover:border-rose-500/50 shadow-lg flex items-center gap-4 group text-left transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-md">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-['Syne'] font-extrabold text-sm text-white uppercase group-hover:text-rose-400 transition-colors">
                Instagram
              </h4>
              <p className="text-[11px] text-white/50">@dreamzuniforms</p>
            </div>
          </a>

        </div>

        {/* Main Grid: Form & Showroom Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Form */}
          <div className="lg:col-span-7 bg-[#18181C] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
            <h3 className="font-['Syne'] text-xl font-extrabold text-white uppercase mb-2">
              Send us a Message
            </h3>
            <p className="text-xs text-white/60 mb-6">
              Fill out the form below and our institutional sales team will reply within 2 business hours.
            </p>

            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Kumar"
                      className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white uppercase mb-1">
                      Organization Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.org}
                      onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                      placeholder="Company / School / Hospital"
                      className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white uppercase mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 94884 67632"
                      className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white uppercase mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@company.com"
                      className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white uppercase mb-1">
                    Requirement Type
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                  >
                    <option className="bg-[#18181C]">Uniform Manufacturing</option>
                    <option className="bg-[#18181C]">Fabric Sourcing</option>
                    <option className="bg-[#18181C]">Bulk Institutional Orders</option>
                    <option className="bg-[#18181C]">Custom Apparel Solutions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white uppercase mb-1">
                    Message / Specifications
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your requirements, quantity estimates, preferred colors..."
                    className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#FFD700] text-[#111113] font-bold text-xs uppercase hover:bg-white transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#111113]" />
                  <span>Send Direct Message</span>
                </button>
              </form>
            ) : (
              <div className="p-8 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-[#FFD700] mx-auto" />
                <h4 className="font-['Syne'] text-xl font-extrabold text-white uppercase">Message Sent Successfully!</h4>
                <p className="text-xs text-white/70">
                  Thank you, <span className="font-bold text-white">{formData.name}</span>. Our representative will contact you at <span className="font-bold text-[#FFD700]">{formData.phone}</span> shortly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2 rounded-lg bg-white/10 text-white text-xs font-bold uppercase hover:bg-white/20"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Office & Showroom Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#18181C] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl space-y-6">
              <h3 className="font-['Syne'] text-xl font-extrabold text-white uppercase">
                Headquarters & Showroom
              </h3>

              <div className="space-y-4 text-xs text-white/70">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-black/60 text-[#FFD700] border border-[#FFD700]/30 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white uppercase">{branding.name}</h5>
                    <p className="text-white/60 mt-0.5">
                      Main Industrial Road, Near MG Road Avenue, Thiruvananthapuram, Kerala — 695001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-black/60 text-[#FFD700] border border-[#FFD700]/30 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white uppercase">Business Hours</h5>
                    <p className="text-white/60 mt-0.5">
                      Mon – Sat: 9:00 AM – 7:30 PM (IST)<br />
                      Sunday: By Prior Appointment
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-black/60 text-[#FFD700] border border-[#FFD700]/30 shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#FFD700]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white uppercase">Fast SLA Response Guarantee</h5>
                    <p className="text-white/60 mt-0.5">
                      Inquiries via WhatsApp or Contact Form receive responses within 2 hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Callout Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-900 border border-emerald-500/40 text-white shadow-xl space-y-3">
              <span className="px-2.5 py-1 rounded-md bg-black/40 text-[#FFD700] text-[10px] font-bold tracking-wider uppercase border border-[#FFD700]/30">
                24/7 WHATSAPP DESK
              </span>
              <h4 className="font-['Syne'] text-lg font-extrabold uppercase">Need Immediate Fabrics or Uniform Specs?</h4>
              <p className="text-xs text-emerald-100">
                Chat directly with our master fabric consultant on WhatsApp.
              </p>
              <a
                href="https://wa.me/919488467632"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-bold uppercase hover:bg-emerald-400 transition-colors shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

