import { COMPANY } from '../data/siteData';
import { Icon } from './Icons';

export default function SocialLinks() {
  return (
    <div className="social">
      {COMPANY.socialLinks.map((item) => (
        <a key={item.label} href={item.href} aria-label={item.label}>
          <Icon name={item.icon} />
        </a>
      ))}
    </div>
  );
}
