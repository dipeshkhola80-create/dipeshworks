/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FeaturedProjectSection } from './components/FeaturedProjectSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseMeSection } from './components/WhyChooseMeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LiveDemoModal } from './components/LiveDemoModal';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStartSimilar = () => {
    handleSelectService('Business Website Development');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#E5B567] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#09090B]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <FeaturedProjectSection onOpenPreview={() => setDemoModalOpen(true)} />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseMeSection />
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer />

      <LiveDemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        onStartSimilar={handleStartSimilar}
      />
    </div>
  );
}
