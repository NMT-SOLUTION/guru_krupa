import { useEffect } from 'react';

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="lightbox open"
      id="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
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
      <img id="lbImg" src={image.src} alt={image.alt} />
    </div>
  );
}
