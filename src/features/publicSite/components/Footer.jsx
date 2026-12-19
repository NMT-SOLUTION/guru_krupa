import { Link } from 'react-router-dom';
import { FOOTER_QUICK_LINKS } from '../../../data/siteData';
import { Icon } from '../../../shared/components/BrandIcons';
import Brand from './Brand';
import SocialLinks from './SocialLinks';

export default function Footer({ settings, contact, services }) {
  const year = new Date().getFullYear();
  const footerServices = services.slice(0, 3);

  return (
    <footer>
      <div className="container wrap">
        <Brand settings={settings} variant="light" />

        <div>
          <h4>Quick Links</h4>
          <ul>
            {FOOTER_QUICK_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Our Services</h4>
          <ul>
            {footerServices.map((svc) => (
              <li key={svc.id}>
                <a href="#services">{svc.title}</a>
              </li>
            ))}
            <li>
              <a href="#services">And More...</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Follow Us</h4>
          <SocialLinks links={contact.socialLinks} />
        </div>

        <div className="motto-wrap">
          <div className="motto">{settings.motto}</div>
          <svg
            className="motto-swoosh"
            viewBox="0 0 260 22"
            aria-hidden="true"
          >
            <path
              d="M6 17 C78 8, 168 4, 254 8 C178 12, 96 15, 22 20 Z"
              fill="#f5bc33"
            />
          </svg>
        </div>
      </div>

      <div className="copy">
        <div className="container">
          <span>
            &copy; <span id="yr">{year}</span> {settings.fullName}. All Rights
            Reserved.
          </span>
          <span className="designed">
            Designed with <Icon name="heart" className="i heart" /> for a better
            tomorrow. &nbsp;&bull;&nbsp;{' '}
            <Link
              to="/admin"
              style={{
                color: '#d6a23a',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Admin Portal
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
