import { useState } from 'react';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/siteData';
import Brand from './Brand';
import { Icon } from './Icons';

export default function Header({ activeId }) {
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
    }
  }

  return (
    <header className="site">
      <div className="container">
        <Brand ariaLabel={`${COMPANY.fullName} home`} />

        <nav
          className={`main${menuOpen ? ' open' : ''}`}
          id="nav"
          aria-label="Main"
        >
          <ul>
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;

              if (link.hasDropdown) {
                return (
                  <li
                    key={link.id}
                    className={`has-drop${servicesOpen ? ' open' : ''}`}
                  >
                    <a
                      href={link.href}
                      id="svc-link"
                      className={isActive ? 'active' : undefined}
                      onClick={handleServicesClick}
                    >
                      {link.label} <Icon name="down" />
                    </a>
                    <div className="drop">
                      {SERVICES.map((service) => (
                        <a
                          key={service.id}
                          href="#services"
                          onClick={closeMenu}
                        >
                          {service.title}
                        </a>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={isActive ? 'active' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href={COMPANY.phoneHref} className="btn btn-gold btn-sm cta">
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
