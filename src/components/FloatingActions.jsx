import { COMPANY } from '../data/siteData';
import { Icon } from './Icons';

export default function FloatingActions({ showToTop }) {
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

      <a href={COMPANY.phoneHref} className="call-fab" aria-label="Call us">
        <Icon name="phone" />
      </a>
    </>
  );
}
