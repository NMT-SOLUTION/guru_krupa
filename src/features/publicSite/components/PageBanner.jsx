import { Link } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import { toPhoneHref } from '../../../shared/utils/formatters';

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  contact,
  onOpenContact,
}) {
  return (
    <section className="subpage-banner">
      <div className="container">
        <nav className="subpage-crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{title}</span>
        </nav>
        {eyebrow && <div className="subpage-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        <div className="subpage-actions">
          {contact?.phone && (
            <a href={toPhoneHref(contact.phone)} className="btn btn-gold btn-sm">
              <Icon name="phone" /> Call Now: {contact.phone}
            </a>
          )}
          {onOpenContact && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onOpenContact()}
            >
              Send an Enquiry <Icon name="arrow" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
