import { useEffect } from 'react';
import { Icon } from '../../../shared/components/BrandIcons';

export default function Lightbox({ image, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!image) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev?.();
      if (event.key === 'ArrowRight') onNext?.();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <div
      className="lightbox open"
      id="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="close"
        id="lbClose"
        aria-label="Close"
        onClick={onClose}
      >
        &times;
      </button>

      {onPrev && (
        <button
          type="button"
          className="lb-nav prev"
          aria-label="Previous image"
          onClick={onPrev}
        >
          <Icon name="left" />
        </button>
      )}

      <figure className="lb-figure">
        <img id="lbImg" src={image.src} alt={image.alt} />
        <figcaption>{image.alt}</figcaption>
      </figure>

      {onNext && (
        <button
          type="button"
          className="lb-nav next"
          aria-label="Next image"
          onClick={onNext}
        >
          <Icon name="right" />
        </button>
      )}
    </div>
  );
}
