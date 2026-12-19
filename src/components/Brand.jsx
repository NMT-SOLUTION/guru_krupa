import { COMPANY } from '../data/siteData';
import { BrandLogo } from './Icons';

export default function Brand({ ariaLabel }) {
  return (
    <a href="#home" className="brand" aria-label={ariaLabel}>
      <BrandLogo />
      <div>
        <div className="name">{COMPANY.brandName}</div>
        <div className="sub">{COMPANY.brandSub}</div>
        <div className="tag">{COMPANY.tagline}</div>
      </div>
    </a>
  );
}
