import {
  COMPANY,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
} from '../data/siteData';
import Brand from './Brand';
import { Icon } from './Icons';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container wrap">
        <Brand variant="light" />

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
            {FOOTER_SERVICE_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Follow Us</h4>
          <SocialLinks />
        </div>

        <div className="motto-wrap">
          <div className="motto">{COMPANY.motto}</div>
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
            &copy; <span id="yr">{year}</span> {COMPANY.fullName}. All Rights
            Reserved.
          </span>
          <span className="designed">
            Designed with <Icon name="heart" className="i heart" /> for a better
            tomorrow.
          </span>
        </div>
      </div>
    </footer>
  );
}
