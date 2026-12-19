import { useOutletContext } from 'react-router-dom';
import { usePageSeo } from '../../shared/hooks/usePageSeo';
import AboutSection from './components/AboutSection';
import ClientsSection from './components/ClientsSection';
import GallerySection from './components/GallerySection';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import TeamSection from './components/TeamSection';
import TouchStrip from './components/TouchStrip';

export default function PublicHomePage() {
  const { data, openContact } = useOutletContext();

  usePageSeo({
    title: `${data.settings.fullName} | Logistics, Trading and Travels in Pune`,
    description:
      'Gurukrupa Global Trading, Pune: transportation and logistics, warehousing and distribution, travels and tourism, facility management, import and export, industrial supplies and procurement.',
  });

  return (
    <>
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
    </>
  );
}
