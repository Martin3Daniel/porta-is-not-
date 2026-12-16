import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FunnelWalkthrough } from './components/FunnelWalkthrough';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { LiveSocialShowcase } from './components/LiveSocialShowcase';
import { ProductionSpotlight } from './components/ProductionSpotlight';
import { DeliverablesMatrix } from './components/DeliverablesMatrix';
import { ConversionFooter } from './components/ConversionFooter';

export default function App() {
  const [preselectedEngagement, setPreselectedEngagement] = useState<'retainer' | 'direct-role'>(
    'retainer'
  );

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPathway = (pathwayId: 'retainer' | 'direct-role') => {
    setPreselectedEngagement(pathwayId);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onBookClick={() => scrollToSection('contact')} />
      <main className="flex-1">
        <HeroSection
          onBookClick={() => scrollToSection('contact')}
          onInspectCases={() => scrollToSection('case-studies')}
        />
        <FunnelWalkthrough />
        <CaseStudiesSection />
        <LiveSocialShowcase />
        <ProductionSpotlight />
        <DeliverablesMatrix onSelectPathway={handleSelectPathway} />
      </main>
      <ConversionFooter preselectedEngagement={preselectedEngagement} />
    </div>
  );
}
