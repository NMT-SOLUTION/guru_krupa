import { Icon } from '../../../shared/components/BrandIcons';
import { toPhoneHref } from '../../../shared/utils/formatters';

export default function FloatingActions({ showToTop, contact }) {
  return (
    <>
      <a
        href="#home"
        className={`to-top${showToTop ? ' show' : ''}`}
        id="toTop"
        aria-label="Back to top"
      >
        <Icon name="up" />
      </a>

      <a
        href={toPhoneHref(contact.phone)}
        className="call-fab"
        aria-label="Call us"
      >
        <Icon name="phone" />
      </a>
    </>
  );
}
