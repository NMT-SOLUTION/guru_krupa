import { Link } from 'react-router-dom';
import { Icon } from './BrandIcons';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  actionLabel,
  actionTo,
  onActionClick,
}) {
  return (
    <div className={`gk-sec-head gk-sec-head--${align}`}>
      <div className="gk-sec-head__copy">
        {eyebrow && <span className="gk-sec-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-outline-navy btn-sm">
          {actionLabel} <Icon name="arrow" />
        </Link>
      )}
      {actionLabel && !actionTo && onActionClick && (
        <button
          type="button"
          className="btn btn-outline-navy btn-sm"
          onClick={onActionClick}
        >
          {actionLabel} <Icon name="arrow" />
        </button>
      )}
    </div>
  );
}
