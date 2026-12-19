import { useMemo, useState } from 'react';
import Reveal from '../../../shared/components/Reveal';
import { resolveGalleryImage } from '../../../shared/utils/mediaPresets';
import Lightbox from './Lightbox';

export default function GallerySection({ gallery }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const items = useMemo(
    () =>
      gallery.map((item, idx) => ({
        id: item.id,
        src: resolveGalleryImage(item, idx),
        alt: item.altText || item.title,
      })),
    [gallery]
  );

  function handlePrev() {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }

  function handleNext() {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }

  return (
    <>
      <section id="gallery" className="gallery-section">
        <div className="container">
          <Reveal className="title compact">
            <h2>Our Gallery</h2>
            <p>A glimpse of our journey</p>
          </Reveal>

          <div className="gallery">
            {items.map((item, index) => (
              <Reveal
                as="button"
                type="button"
                key={item.id}
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        image={selectedIndex !== null ? items[selectedIndex] : null}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
