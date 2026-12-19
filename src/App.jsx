import { useState } from 'react';
import AboutSection from './components/AboutSection';
import ClientsSection from './components/ClientsSection';
import EnquiryModal from './components/EnquiryModal';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import TeamSection from './components/TeamSection';
import TopBar from './components/TopBar';
import TouchStrip from './components/TouchStrip';
import { NAV_LINKS } from './data/siteData';
import { useScrollSpy } from './hooks/useScrollSpy';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function App() {
  const { activeId, showToTop } = useScrollSpy(SECTION_IDS);
  const [enquiryState, setEnquiryState] = useState({
    open: false,
    service: '',
  });

  function openContact(service = '') {
    setEnquiryState({ open: true, service });
  }

  function closeContact() {
    setEnquiryState((prev) => ({ ...prev, open: false }));
  }

  return (
    <>
      <TopBar />
      <Header activeId={activeId} />
      <main>
        <Hero onOpenContact={openContact} />
        <ServicesSection onSelectService={openContact} />
        <AboutSection onOpenContact={openContact} />
        <TeamSection />
        <ClientsSection />
        <GallerySection />
        <TouchStrip onOpenContact={openContact} />
      </main>
      <Footer />
      <FloatingActions showToTop={showToTop} />
      <EnquiryModal
        isOpen={enquiryState.open}
        initialService={enquiryState.service}
        onClose={closeContact}
      />
    </>
  );
}
