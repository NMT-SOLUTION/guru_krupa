import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../../data/siteData';
import { useScrollSpy } from '../../../shared/hooks/useScrollSpy';
import { fetchPublicSite } from '../publicSiteSlice';
import EnquiryModal from './EnquiryModal';
import FloatingActions from './FloatingActions';
import Footer from './Footer';
import Header from './Header';
import TopBar from './TopBar';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

const ROUTE_TO_NAV_ID = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/team': 'team',
  '/gallery': 'gallery',
  '/clients': 'clients',
  '/contact': 'contact',
};

export default function PublicLayout() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { data } = useSelector((state) => state.publicSite);
  const { activeId: scrollActiveId, showToTop } = useScrollSpy(SECTION_IDS);

  const [enquiryState, setEnquiryState] = useState({
    open: false,
    service: '',
  });

  useEffect(() => {
    dispatch(fetchPublicSite());
  }, [dispatch]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  const activeId =
    location.pathname === '/'
      ? scrollActiveId
      : ROUTE_TO_NAV_ID[location.pathname] || 'home';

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
      <main id="top">
        <Outlet context={{ data, openContact }} />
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
