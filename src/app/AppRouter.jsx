import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from '../features/auth/LoginPage';
import ProtectedRoute from '../features/auth/ProtectedRoute';
import AboutPage from '../features/cms/AboutPage';
import BrandingPage from '../features/cms/BrandingPage';
import ClientsPage from '../features/cms/ClientsPage';
import ContactPage from '../features/cms/ContactPage';
import GalleryPage from '../features/cms/GalleryPage';
import ServicesPage from '../features/cms/ServicesPage';
import TeamPage from '../features/cms/TeamPage';
import AdminLayout from '../features/dashboard/AdminLayout';
import DashboardOverviewPage from '../features/dashboard/DashboardOverviewPage';
import EnquiriesPage from '../features/enquiries/EnquiriesPage';
import PublicLayout from '../features/publicSite/components/PublicLayout';
import PublicAboutPage from '../features/publicSite/pages/PublicAboutPage';
import PublicClientsPage from '../features/publicSite/pages/PublicClientsPage';
import PublicContactPage from '../features/publicSite/pages/PublicContactPage';
import PublicGalleryPage from '../features/publicSite/pages/PublicGalleryPage';
import PublicServicesPage from '../features/publicSite/pages/PublicServicesPage';
import PublicTeamPage from '../features/publicSite/pages/PublicTeamPage';
import PublicHomePage from '../features/publicSite/PublicHomePage';
import SettingsPage from '../features/security/SettingsPage';
import ToastContainer from '../shared/components/ToastContainer';

export function AppRoutes() {
  return (
    <>
      <ToastContainer />
      <Routes>
        {/* 7 Public Website Routes sharing DRY PublicLayout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<PublicHomePage />} />
          <Route path="/about" element={<PublicAboutPage />} />
          <Route path="/services" element={<PublicServicesPage />} />
          <Route path="/team" element={<PublicTeamPage />} />
          <Route path="/gallery" element={<PublicGalleryPage />} />
          <Route path="/clients" element={<PublicClientsPage />} />
          <Route path="/contact" element={<PublicContactPage />} />
        </Route>

        {/* Admin Authentication */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Protected Admin Dashboard (10 Modules) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardOverviewPage />} />
          <Route path="branding" element={<BrandingPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="enquiries" element={<EnquiriesPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
