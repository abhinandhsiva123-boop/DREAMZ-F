import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Sparkles, 
  CheckCircle, 
  Send, 
  ShieldCheck, 
  Calculator, 
  Building, 
  Clock, 
  FileText,
  AlertCircle,
  MessageSquare
} from 'lucide-react';

interface QuoteCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialFabric?: string;
}

export const QuoteCalculatorModal: React.FC<QuoteCalculatorModalProps> = ({ 
  isOpen, 
  onClose,
  initialFabric = ''
}) => {
  const [sector, setSector] = useState<string>('Corporate Organizations');
  const [uniformType, setUniformType] = useState<string>('Executive Chef Coats & Culinary Uniforms');
  const [fabricType, setFabricType] = useState<string>(initialFabric || 'Royal Poly-Viscose Suiting');
  const [quantityTier, setQuantityTier] = useState<string>('200 - 500 sets');
  const [brandingOptions, setBrandingOptions] = useState<string[]>(['Chest Logo Embroidery']);
  
  // Contact details
  const [orgName, setOrgName] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');

  if (!isOpen) return null;

  const toggleBranding = (opt: string) => {
    if (brandingOptions.includes(opt)) {
      setBrandingOptions(brandingOptions.filter(b => b !== opt));
    } else {
      setBrandingOptions([...brandingOptions, opt]);
    }
  };

  const getWhatsAppUrl = () => {
    const messageLines = [
      `*NEW B2B QUOTE REQUEST — DREAMZ FABRICS & GARMENTS*`,
      `------------------------------------------------`,
      `*Organization:* ${orgName || 'Not specified'}`,
      `*Contact Person:* ${fullName || 'Not specified'}`,
      `*Phone:* ${phone || 'Not specified'}`,
      `*Email:* ${email || 'Not specified'}`,
      `------------------------------------------------`,
      `*Sector/Industry:* ${sector}`,
      `*Uniform Type:* ${uniformType}`,
      `*Fabric Grade:* ${fabricType}`,
      `*Quantity Tier:* ${quantityTier}`,
      `*Custom Branding:* ${brandingOptions.length > 0 ? brandingOptions.join(', ') : 'None'}`,
      refCode ? `*Reference ID:* ${refCode}` : '',
      `------------------------------------------------`,
      `Hello Dreamz Fabrics & Garments team, please send me the formal B2B quotation & sample availability.`
    ].filter(Boolean).join('\n');

    return `https://wa.me/919488467632?text=${encodeURIComponent(messageLines)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = 'DG-' + Math.floor(100000 + Math.random() * 900000);
    setRefCode(randomCode);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto font-['Space_Mono',monospace]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#18181C] text-[#F8F7F4] max-w-3xl w-full rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl relative my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 rounded-xl bg-black/60 hover:bg-white/10 text-white transition-colors z-10 border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[#FFD700] text-[#111113] shadow-md font-bold">
                <Sparkles className="w-6 h-6 text-[#111113]" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FFD700]">
                  INSTANT B2B QUOTATION REQUEST
                </span>
                <h2 className="font-['Syne'] text-xl sm:text-2xl font-extrabold text-white uppercase">
                  Request a Uniform & Fabric Quote
                </h2>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Step 1: Sector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  1. Select Industry / Sector
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {['Corporate Organizations', 'Healthcare', 'Educational Institutions'].map((sec) => (
                    <button
                      type="button"
                      key={sec}
                      onClick={() => setSector(sec)}
                      className={`p-3 rounded-lg text-xs font-bold uppercase text-left transition-all border ${
                        sector === sec
                          ? 'bg-[#FFD700] text-[#111113] border-[#FFD700] shadow-md'
                          : 'bg-black/50 text-white/80 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {sec}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Uniform & Fabric Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Uniform Type
                  </label>
                  <select
                    value={uniformType}
                    onChange={(e) => setUniformType(e.target.value)}
                    className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs font-bold text-white focus:outline-none focus:border-[#FFD700]"
                  >
                    <option className="bg-[#18181C]">Executive Chef Coats & Culinary Uniforms</option>
                    <option className="bg-[#18181C]">Hospitality Front Desk & Staff Attire</option>
                    <option className="bg-[#18181C]">Corporate Staff Shirts & Trousers</option>
                    <option className="bg-[#18181C]">Antimicrobial Medical Scrubs</option>
                    <option className="bg-[#18181C]">Doctor Lab Coats</option>
                    <option className="bg-[#18181C]">School Uniform Sets (Pinafore/Shirts)</option>
                    <option className="bg-[#18181C]">Custom Industrial Workwear</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Fabric Grade Preference
                  </label>
                  <select
                    value={fabricType}
                    onChange={(e) => setFabricType(e.target.value)}
                    className="w-full p-3 rounded-lg bg-black/50 border border-white/10 text-xs font-bold text-white focus:outline-none focus:border-[#FFD700]"
                  >
                    <option className="bg-[#18181C]">Royal Poly-Viscose Suiting</option>
                    <option className="bg-[#18181C]">BioProtect Antimicrobial Poplin</option>
                    <option className="bg-[#18181C]">Heavy-Duty Cotton Drill</option>
                    <option className="bg-[#18181C]">Executive Oxford Cotton</option>
                    <option className="bg-[#18181C]">Client Specification Custom Sourcing</option>
                  </select>
                </div>
              </div>

              {/* Step 3: Quantity Tier */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Estimated Quantity Tier
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['50 - 200 sets', '200 - 500 sets', '500 - 2,000 sets', '2,000+ sets'].map((q) => (
                    <button
                      type="button"
                      key={q}
                      onClick={() => setQuantityTier(q)}
                      className={`p-2.5 rounded-lg text-xs font-bold uppercase text-center transition-all border ${
                        quantityTier === q
                          ? 'bg-[#FFD700] text-[#111113] border-[#FFD700]'
                          : 'bg-black/50 text-white/80 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Branding Add-ons */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Custom Branding & Customization
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Chest Logo Embroidery', 'Screen Printing', 'Custom Woven Neck Labels', 'Engraved Metal Buttons'].map((b) => {
                    const isChecked = brandingOptions.includes(b);
                    return (
                      <button
                        type="button"
                        key={b}
                        onClick={() => toggleBranding(b)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all border flex items-center gap-1.5 ${
                          isChecked
                            ? 'bg-[#FFD700] text-[#111113] border-[#FFD700]'
                            : 'bg-black/50 text-white/80 border-white/10'
                        }`}
                      >
                        <CheckCircle className={`w-3.5 h-3.5 ${isChecked ? 'text-[#111113]' : 'text-white/40'}`} />
                        <span>{b}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 5: Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-white uppercase mb-1">
                    Organization / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. Rajadhani Group / St. Joseph School"
                    className="w-full p-2.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-white uppercase mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Mr. John Doe"
                    className="w-full p-2.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-white uppercase mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 94884 67632"
                    className="w-full p-2.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-white uppercase mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@organization.com"
                    className="w-full p-2.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                  />
                </div>
              </div>

              {/* Estimated Production Time Badge */}
              <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-center gap-3 text-xs text-white/80">
                <Clock className="w-5 h-5 text-[#FFD700] shrink-0" />
                <div>
                  <span className="font-bold text-[#FFD700] uppercase">Estimated Production Lead Time: </span>
                  12 - 18 business days from sample approval. Includes size-sorted dispatch.
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="py-3.5 px-4 rounded-xl bg-[#FFD700] text-[#111113] font-bold text-xs uppercase shadow-xl hover:bg-white transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#111113]" />
                  <span>Submit Web Request</span>
                </button>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSubmit}
                  className="py-3.5 px-4 rounded-xl bg-emerald-500 text-white font-bold text-xs uppercase shadow-xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 border border-emerald-400/40"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30 mx-auto flex items-center justify-center shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
                REQUEST RECEIVED
              </span>
              <h2 className="font-['Syne'] text-2xl font-extrabold text-white uppercase mt-1">
                Thank You, {fullName || 'Valued Client'}!
              </h2>
              <p className="text-xs text-white/70 mt-2 max-w-md mx-auto leading-relaxed">
                Your quotation request for <span className="font-bold text-[#FFD700]">{orgName || 'your organization'}</span> has been prepared. You can send this detailed specification directly to our WhatsApp team for instant response!
              </p>
            </div>

            {/* Reference Card */}
            <div className="p-5 rounded-xl bg-black/50 border border-white/10 max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">Reference ID:</span>
                <span className="font-mono font-bold text-[#FFD700]">{refCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Selected Uniform:</span>
                <span className="font-semibold text-white">{uniformType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Fabric Grade:</span>
                <span className="font-semibold text-white">{fabricType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Quantity Tier:</span>
                <span className="font-semibold text-white">{quantityTier}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 text-white text-xs font-bold uppercase hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 border border-emerald-400/40 shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open Quote in WhatsApp</span>
              </a>

              <button
                onClick={resetForm}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FFD700] text-[#111113] text-xs font-bold uppercase hover:bg-white transition-colors"
              >
                Return to Website
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

