export default function Card({
  title,
  subtitle,
  actions,
  children,
  className = '',
  noPadding = false,
}) {
  return (
    <section className={`adm-card ${className}`.trim()}>
      {(title || actions) && (
        <header className="adm-card__header">
          <div>
            {title && <h3 className="adm-card__title">{title}</h3>}
            {subtitle && <p className="adm-card__subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="adm-card__actions">{actions}</div>}
        </header>
      )}
      <div className={noPadding ? '' : 'adm-card__body'}>{children}</div>
    </section>
  );
}
