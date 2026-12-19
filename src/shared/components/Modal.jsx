import { useEffect } from 'react';

export default function Modal({
  isOpen,
  title,
  subtitle,
  onClose,
  children,
  footer,
  size = 'md',
}) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose?.();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="adm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className={`adm-modal adm-modal--${size}`}>
        <div className="adm-modal__header">
          <div>
            {title && <h3 className="adm-modal__title">{title}</h3>}
            {subtitle && <p className="adm-modal__subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="adm-modal__close"
            aria-label="Close modal"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="adm-modal__body">{children}</div>
        {footer && <div className="adm-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}
