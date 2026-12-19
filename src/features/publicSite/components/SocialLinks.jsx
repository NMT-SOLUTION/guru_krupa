import { Icon } from '../../../shared/components/BrandIcons';

export default function SocialLinks({ links = [] }) {
  return (
    <div className="social">
      {links.map((item) => (
        <a
          key={item.label}
          href={item.href || item.url || '#'}
          aria-label={item.label}
          target={item.href?.startsWith('http') || item.url?.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
        >
          <Icon name={item.icon || 'fb'} />
        </a>
      ))}
    </div>
  );
}
