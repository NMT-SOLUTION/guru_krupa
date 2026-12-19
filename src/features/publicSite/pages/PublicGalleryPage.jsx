import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  EXTENDED_GALLERY_ITEMS,
  GALLERY_STATS,
  WHY_CHOOSE_ITEMS,
} from '../../../data/richContent';
import FeatureGrid from '../../../shared/components/FeatureGrid';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import StatsGrid from '../../../shared/components/StatsGrid';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import {
  resolveGalleryImage,
  resolveGalleryMediaKey,
} from '../../../shared/utils/mediaPresets';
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
      'Explore Gurukrupa Global Trading fleet operations, high-bay warehousing, customs container yards, cold-chain facilities, executive travels, and engineering teams.',
  });

  // Merge CMS gallery items with extended operations showcase so Gallery page is always rich & comprehensive
  const mergedGallery = useMemo(() => {
    const cmsItems = gallery.map((item, idx) => ({
      id: `cms-${item.id}`,
      mediaKey: resolveGalleryMediaKey(item, idx),
      customSrc: item.imageUrl,
      src: resolveGalleryImage(item, idx),
      alt: item.altText || item.title,
      title: item.title || item.altText,
      category: item.category || 'Operations',
      location: 'Pune & Western India Hub',
    }));

    const seenKeys = new Set(cmsItems.map((c) => c.mediaKey));
    const extras = EXTENDED_GALLERY_ITEMS.filter(
      (ext) => !seenKeys.has(ext.mediaKey)
    ).map((ext) => ({
      id: ext.id,
      mediaKey: ext.mediaKey,
      customSrc: '',
      src: `/media/desktop/${ext.mediaKey}.jpg`,
      alt: ext.alt,
      title: ext.title,
      category: ext.category,
      location: ext.location,
    }));

    return [...cmsItems, ...extras];
  }, [gallery]);

  const categories = useMemo(
    () => [
      'All',
      ...Array.from(
        new Set(mergedGallery.map((g) => g.category).filter(Boolean))
      ),
    ],
    [mergedGallery]
  );

  const items = useMemo(() => {
    if (category === 'All') return mergedGallery;
    return mergedGallery.filter((g) => g.category === category);
  }, [mergedGallery, category]);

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
        subtitle="A closer visual look at our dedicated commercial fleets, high-bay warehouses, customs port terminals, corporate mobility, and engineering sites."
        contact={contact}
        onOpenContact={openContact}
      />

      {/* 1. Infrastructure Stats + Filterable Responsive Gallery Grid */}
      <section className="subpage-section">
        <div className="container">
          <StatsGrid items={GALLERY_STATS} tone="light" />

          <div className="gk-spacer-xl">
            <SectionHeader
              eyebrow="Visual Archive"
              title="Operations Across Every Vertical"
              subtitle="Click any photograph to open full-resolution lightbox view with keyboard navigation."
            />

            <div className="public-filter-bar public-filter-bar--center">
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

            <div className="gk-gallery-grid gk-gallery-grid--large">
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
                    {item.location && <small>{item.location}</small>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Infrastructure Standards Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Operational Excellence"
            title="Infrastructure Standards Behind Every Photo"
            subtitle="Every facility, vehicle, and technician operates under documented safety, security, and quality protocols."
          />
          <FeatureGrid items={WHY_CHOOSE_ITEMS.slice(0, 3)} columns={3} />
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
