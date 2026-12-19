import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BrandLogo, Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import StatusBadge from '../../shared/components/StatusBadge';
import { usePageSeo } from '../../shared/hooks/usePageSeo';
import { hasPermission, ROLE_LABELS } from '../../shared/utils/formatters';
import { logoutUser } from '../auth/authSlice';
import { closeSidebar, toggleSidebar } from '../ui/uiSlice';
import { publishSiteChanges } from './dashboardSlice';

const NAV_ITEMS = [
  { to: '/admin', end: true, label: 'Dashboard', icon: 'dashboard' },
  { to: '/admin/branding', label: 'Company & Branding', icon: 'building' },
  { to: '/admin/about', label: 'About Us', icon: 'info' },
  { to: '/admin/services', label: 'Services', icon: 'truck' },
  { to: '/admin/team', label: 'Our Team', icon: 'users' },
  { to: '/admin/gallery', label: 'Gallery', icon: 'image' },
  { to: '/admin/clients', label: 'Valued Clients', icon: 'hand' },
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'inbox' },
  { to: '/admin/contact', label: 'Contact & Support', icon: 'phone' },
  { to: '/admin/settings', label: 'Settings & Security', icon: 'shield' },
];

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { publishing } = useSelector((state) => state.dashboard);
  const { sidebarOpen } = useSelector((state) => state.ui);

  usePageSeo({
    title: 'Admin Dashboard | Gurukrupa Global Trading',
    description: 'Gurukrupa Global Trading CMS & Security Administration.',
    noIndex: true,
  });

  const canPublish = hasPermission(user, 'content:publish');

  async function handleLogout() {
    await dispatch(logoutUser());
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="adm-shell">
      <aside className={`adm-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="adm-sidebar__brand">
          <BrandLogo variant="light" style={{ width: 48, height: 38 }} />
          <div>
            <strong>GURUKRUPA</strong>
            <span>ADMIN CMS</span>
          </div>
        </div>

        <nav className="adm-sidebar__nav" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => dispatch(closeSidebar())}
              className={({ isActive }) =>
                `adm-nav-item ${isActive ? 'is-active' : ''}`
              }
            >
              <Icon name={item.icon} className="adm-nav-ico" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="adm-sidebar__footer">
          <div className="adm-user-box">
            <div className="adm-user-avatar">
              {(user?.fullName || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="adm-user-meta">
              <div className="adm-user-name">{user?.fullName}</div>
              <StatusBadge
                value={user?.role}
                label={ROLE_LABELS[user?.role] || user?.role}
              />
            </div>
          </div>
          <button
            type="button"
            className="adm-logout-btn"
            onClick={handleLogout}
          >
            <Icon name="logout" className="adm-ico" /> Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="adm-sidebar-backdrop"
          onClick={() => dispatch(closeSidebar())}
        />
      )}

      <div className="adm-main-wrap">
        <header className="adm-topbar">
          <div className="adm-topbar__left">
            <button
              type="button"
              className="adm-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => dispatch(toggleSidebar())}
            >
              &#9776;
            </button>
            <span className="adm-topbar__title">
              Gurukrupa Global Trading &mdash; Website Management
            </span>
          </div>

          <div className="adm-topbar__right">
            <Link to="/" target="_blank" className="adm-btn adm-btn--ghost adm-btn--sm">
              <Icon name="external" className="adm-ico" /> Live Site
            </Link>
            {canPublish && (
              <Button
                variant="gold"
                size="sm"
                loading={publishing}
                onClick={() => dispatch(publishSiteChanges())}
              >
                <Icon name="check" className="adm-ico" /> Publish Changes
              </Button>
            )}
          </div>
        </header>

        <main className="adm-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
