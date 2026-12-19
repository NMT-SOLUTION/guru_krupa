import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteData';
import Lightbox from './Lightbox';
import Reveal from './Reveal';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  function handlePrev() {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }

  function handleNext() {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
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
            {GALLERY_ITEMS.map((item, index) => (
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
        image={selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
