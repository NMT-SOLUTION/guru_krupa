import { Link } from 'react-router-dom';
import { resolveApiMediaUrl } from '../../../app/apiClient';
import { BrandLogo } from '../../../shared/components/BrandIcons';

export default function Brand({
  settings,
  ariaLabel,
  variant = 'default',
}) {
  const showHeaderImageLogo = variant !== 'light' && Boolean(settings.logoUrl);

  return (
    <Link to="/" className="brand" aria-label={ariaLabel}>
      {showHeaderImageLogo ? (
        <img
          className="brand-logo-img"
          src={resolveApiMediaUrl(settings.logoUrl)}
          alt={`${settings.fullName} — ${settings.tagline}`}
          fetchPriority="high"
          onError={(event) => {
            if (!event.currentTarget.src.endsWith('/brand-logo.png')) {
              event.currentTarget.src = '/brand-logo.png';
            }
          }}
        />
      ) : (
        <>
          <BrandLogo variant={variant} />
          <div>
            <div className="name">{settings.brandName}</div>
            <div className="sub">{settings.brandSub}</div>
            <div className="tag">{settings.tagline}</div>
          </div>
        </>
      )}
    </Link>
  );
}
