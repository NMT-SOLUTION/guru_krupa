import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import { toPhoneHref } from '../../../shared/utils/formatters';
import Brand from './Brand';

const HEADER_ROUTES = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About Us', to: '/about' },
  { id: 'services', label: 'Services', to: '/services', hasDropdown: true },
  { id: 'team', label: 'Our Team', to: '/team' },
  { id: 'gallery', label: 'Gallery', to: '/gallery' },
  { id: 'clients', label: 'Clients', to: '/clients' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export default function Header({ activeId, settings, contact, services }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  function handleServicesClick(event) {
    if (window.innerWidth <= 900) {
      event.preventDefault();
      setServicesOpen((prev) => !prev);
    } else {
      closeMenu();
    }
  }

  return (
    <header className="site">
      <div className="container">
        <Brand settings={settings} ariaLabel={`${settings.fullName} home`} />

        <nav
          className={`main${menuOpen ? ' open' : ''}`}
          id="nav"
          aria-label="Main"
        >
          <ul>
            {HEADER_ROUTES.map((link) => {
              const isActive = activeId === link.id;
              if (link.hasDropdown) {
                return (
                  <li
                    key={link.id}
                    className={`has-drop${servicesOpen ? ' open' : ''}`}
                  >
                    <Link
                      to={link.to}
                      id="svc-link"
                      className={isActive ? 'active' : undefined}
                      onClick={handleServicesClick}
                    >
                      {link.label} <Icon name="down" />
                    </Link>
                    <div className="drop">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          to={`/services#${service.slug || service.id}`}
                          onClick={closeMenu}
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }
              return (
                <li key={link.id}>
                  <Link
                    to={link.to}
                    className={isActive ? 'active' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href={toPhoneHref(contact.phone)} className="btn btn-gold btn-sm cta">
          <Icon name="phone" />
          Call Now <Icon name="arrow" />
        </a>

        <button
          type="button"
          className="menu-toggle"
          id="menuBtn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '\u00D7' : '\u2630'}
        </button>
      </div>
    </header>
  );
}
