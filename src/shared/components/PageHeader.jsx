export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="adm-page-header">
      <div>
        {eyebrow && <span className="adm-page-header__eyebrow">{eyebrow}</span>}
        <h1 className="adm-page-header__title">{title}</h1>
        {description && (
          <p className="adm-page-header__desc">{description}</p>
        )}
      </div>
      {actions && <div className="adm-page-header__actions">{actions}</div>}
    </header>
  );
}
