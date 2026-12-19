import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Reveal from '../../../shared/components/Reveal';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { resolveGalleryImage } from '../../../shared/utils/mediaPresets';
import Lightbox from '../components/Lightbox';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicGalleryPage() {
  const { data, openContact } = useOutletContext();
  const { gallery, contact, settings } = data;
  const [category, setCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  usePageSeo({
    title: `Photo Gallery | ${settings.fullName}`,
    description:
      'Explore Gurukrupa Global Trading fleet operations, high-bay warehousing, maritime cargo, aviation travels, and facility teams.',
  });

  const categories = useMemo(
    () => [
      'All',
      ...Array.from(new Set(gallery.map((g) => g.category).filter(Boolean))),
    ],
    [gallery]
  );

  const items = useMemo(() => {
    const filtered =
      category === 'All'
        ? gallery
        : gallery.filter((g) => g.category === category);
    return filtered.map((item, idx) => ({
      id: item.id,
      src: resolveGalleryImage(item, idx),
      alt: item.altText || item.title,
      title: item.title,
      category: item.category,
    }));
  }, [gallery, category]);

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
      <PageBanner
        eyebrow="Operations Showcase"
        title="Our Gallery"
        subtitle="A visual glimpse of our fleet, warehousing, port operations, and dedicated teams in action."
        contact={contact}
        onOpenContact={openContact}
      />

      <section className="subpage-section">
        <div className="container">
          <div className="public-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`public-filter-pill ${category === cat ? 'is-active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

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

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
