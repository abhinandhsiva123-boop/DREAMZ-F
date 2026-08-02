import React, { useState, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ServicesSection } from './components/ServicesSection';
import { FabricShowcase } from './components/FabricShowcase';
import { IndustriesSection } from './components/IndustriesSection';
import { ProcessSection } from './components/ProcessSection';
import { TrustedBy } from './components/TrustedBy';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const QuoteCalculatorModal = lazy(() =>
  import('./components/QuoteCalculatorModal').then(module => ({
    default: module.QuoteCalculatorModal
  }))
);

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedFabricForQuote, setSelectedFabricForQuote] = useState('');

  const handleOpenQuoteModal = (fabricName?: string) => {
    if (fabricName) {
      setSelectedFabricForQuote(fabricName);
    } else {
      setSelectedFabricForQuote('');
    }
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#111113] text-[#F8F7F4] font-['Space_Mono',monospace] selection:bg-[#FFD700] selection:text-[#111113] relative">
      {/* Liquid Glass Navbar */}
      <Navbar onRequestQuote={() => handleOpenQuoteModal()} />

      {/* Main Content Area */}
      <main>
        {/* Hero Section */}
        <Hero onRequestQuote={() => handleOpenQuoteModal()} />

        {/* Floating Statistics Counters */}
        <StatsSection />

        {/* About Us & Mission */}
        <AboutSection />

        {/* Why Choose Us - 9 Pillars Grid */}
        <WhyChooseUs />

        {/* Core Services */}
        <ServicesSection onRequestQuote={() => handleOpenQuoteModal()} />

        {/* Fabric Swatch Catalog & Tech Specs */}
        <FabricShowcase onRequestQuote={(fabric) => handleOpenQuoteModal(fabric)} />

        {/* Industries We Serve */}
        <IndustriesSection onRequestQuote={() => handleOpenQuoteModal()} />

        {/* 6-Step Production Process Roadmap */}
        <ProcessSection onRequestQuote={() => handleOpenQuoteModal()} />

        {/* Trusted By & Testimonials */}
        <TrustedBy />

        {/* Direct Action Contact Section */}
        <ContactSection onRequestQuote={() => handleOpenQuoteModal()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />

      {/* Interactive Liquid Glass Quote Modal (Lazy Loaded) */}
      {isQuoteModalOpen && (
        <Suspense fallback={null}>
          <QuoteCalculatorModal
            isOpen={isQuoteModalOpen}
            onClose={() => setIsQuoteModalOpen(false)}
            initialFabric={selectedFabricForQuote}
          />
        </Suspense>
      )}
    </div>
  );
}


