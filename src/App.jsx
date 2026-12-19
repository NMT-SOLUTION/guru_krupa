import AboutSection from './components/AboutSection';
import ClientsSection from './components/ClientsSection';
import ContactSection from './components/ContactSection';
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

  return (
    <>
      <TopBar />
      <Header activeId={activeId} />
      <main>
        <Hero />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <ClientsSection />
        <GallerySection />
        <TouchStrip />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions showToTop={showToTop} />
    </>
  );
}
