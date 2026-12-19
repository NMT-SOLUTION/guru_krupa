import { BrandLogo } from '../../../shared/components/BrandIcons';

export default function Brand({
  settings,
  ariaLabel,
  variant = 'default',
}) {
  return (
    <a href="#home" className="brand" aria-label={ariaLabel}>
      {settings.logoUrl ? (
        <img
          src={settings.logoUrl}
          alt={settings.fullName}
          style={{ width: 64, height: 50, objectFit: 'contain' }}
        />
      ) : (
        <BrandLogo variant={variant} />
      )}
      <div>
        <div className="name">{settings.brandName}</div>
        <div className="sub">{settings.brandSub}</div>
        <div className="tag">{settings.tagline}</div>
      </div>
    </a>
  );
}
