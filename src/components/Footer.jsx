import {
  COMPANY,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
} from '../data/siteData';
import Brand from './Brand';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container wrap">
        <Brand />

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

        <div className="motto">{COMPANY.motto}</div>
      </div>

      <div className="copy">
        <div className="container">
          <span>
            &copy; <span id="yr">{year}</span> {COMPANY.fullName}. All Rights
            Reserved.
          </span>
          <span>Designed with &hearts; for a better tomorrow.</span>
        </div>
      </div>
    </footer>
  );
}
