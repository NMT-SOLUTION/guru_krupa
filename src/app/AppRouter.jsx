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
import PublicHomePage from '../features/publicSite/PublicHomePage';
import SettingsPage from '../features/security/SettingsPage';
import ToastContainer from '../shared/components/ToastContainer';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<PublicHomePage />} />
        <Route path="/admin/login" element={<LoginPage />} />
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
