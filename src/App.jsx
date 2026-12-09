import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AdvantagesSection from './components/AdvantagesSection';
import FeaturedUnitsSection from './components/FeaturedUnitsSection';
import ArchitectureSection from './components/ArchitectureSection';
import FloorPlanSection from './components/FloorPlanSection';
import SpecificationsSection from './components/SpecificationsSection';
import SitePlanSection from './components/SitePlanSection';
import BudgetCalculatorSection from './components/BudgetCalculatorSection';
import ContactWhatsAppSection from './components/ContactWhatsAppSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [selectedUnitId, setSelectedUnitId] = useState('type-36');

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900">
      <Navbar />
      <main>
        <Hero />
        <AdvantagesSection />
        <FeaturedUnitsSection
          selectedUnitId={selectedUnitId}
          onSelectUnit={setSelectedUnitId}
        />
        <ArchitectureSection selectedUnitId={selectedUnitId} />
        <FloorPlanSection
          selectedUnitId={selectedUnitId}
          onSelectUnit={setSelectedUnitId}
        />
        <SpecificationsSection />
        <SitePlanSection />
        <BudgetCalculatorSection
          selectedUnitId={selectedUnitId}
          onSelectUnit={setSelectedUnitId}
        />
        <ContactWhatsAppSection selectedUnitId={selectedUnitId} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
