import { useMemo, useState } from 'react';
import { EXTENDED_GALLERY_ITEMS } from '../../../data/richContent';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import {
  resolveGalleryImage,
  resolveGalleryMediaKey,
} from '../../../shared/utils/mediaPresets';
import Lightbox from './Lightbox';

export default function GallerySection({ gallery }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const items = useMemo(() => {
    const base = gallery.map((item, idx) => ({
      id: item.id,
      mediaKey: resolveGalleryMediaKey(item, idx),
      customSrc: item.imageUrl,
      src: resolveGalleryImage(item, idx),
      alt: item.altText || item.title,
      title: item.title || item.altText,
      category: item.category || 'Operations',
    }));

    // Merge extended operations showcase photos so Home gallery always displays a rich 8-card responsive grid
    const existingKeys = new Set(base.map((b) => b.mediaKey));
    const extras = EXTENDED_GALLERY_ITEMS.filter(
      (ext) => !existingKeys.has(ext.mediaKey)
    ).map((ext) => ({
      id: ext.id,
      mediaKey: ext.mediaKey,
      customSrc: '',
      src: `/media/desktop/${ext.mediaKey}.jpg`,
      alt: ext.alt,
      title: ext.title,
      category: ext.category,
    }));

    return [...base, ...extras].slice(0, 8);
  }, [gallery]);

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
    <section className="gk-home-section gk-section-tinted" id="gallery">
      <div className="container">
        <SectionHeader
          eyebrow="Operations in Action"
          title="Our Gallery"
          subtitle="Explore our commercial freight fleets, high-bay warehousing hubs, customs port yards, and facility teams across India."
          actionLabel="View Full Gallery"
          actionTo="/gallery"
        />

        <div className="gk-gallery-grid">
          {items.map((item, index) => (
            <Reveal
              as="button"
              type="button"
              className="gk-gallery-tile"
              key={item.id}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${item.alt}`}
            >
              <ResponsiveImage
                mediaKey={item.mediaKey}
                customSrc={item.customSrc}
                alt={item.alt}
              />
              <div className="gk-gallery-caption">
                <span className="gk-gallery-cat">{item.category}</span>
                <strong>{item.title}</strong>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        image={selectedIndex !== null ? items[selectedIndex] : null}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
