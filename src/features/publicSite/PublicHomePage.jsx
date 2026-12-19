import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NAV_LINKS } from '../../data/siteData';
import { useScrollSpy } from '../../shared/hooks/useScrollSpy';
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
import { fetchPublicSite } from './publicSiteSlice';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function PublicHomePage() {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.publicSite);
  const { activeId, showToTop } = useScrollSpy(SECTION_IDS);

  const [enquiryState, setEnquiryState] = useState({
    open: false,
    service: '',
  });

  useEffect(() => {
    dispatch(fetchPublicSite());
  }, [dispatch]);

  function openContact(service = '') {
    setEnquiryState({ open: true, service });
  }

  function closeContact() {
    setEnquiryState((prev) => ({ ...prev, open: false }));
  }

  return (
    <>
      <TopBar contact={data.contact} />
      <Header
        activeId={activeId}
        settings={data.settings}
        contact={data.contact}
        services={data.services}
      />
      <main>
        <Hero settings={data.settings} onOpenContact={openContact} />
        <ServicesSection
          services={data.services}
          onSelectService={openContact}
        />
        <AboutSection about={data.about} onOpenContact={openContact} />
        <TeamSection team={data.team} />
        <ClientsSection clients={data.clients} />
        <GallerySection gallery={data.gallery} />
        <TouchStrip contact={data.contact} onOpenContact={openContact} />
      </main>
      <Footer
        settings={data.settings}
        contact={data.contact}
        services={data.services}
      />
      <FloatingActions showToTop={showToTop} contact={data.contact} />
      <EnquiryModal
        isOpen={enquiryState.open}
        initialService={enquiryState.service}
        contact={data.contact}
        services={data.services}
        onClose={closeContact}
      />
    </>
  );
}
