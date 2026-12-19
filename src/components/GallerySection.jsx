import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteData';
import Lightbox from './Lightbox';
import Reveal from './Reveal';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <section id="gallery">
        <div className="container">
          <Reveal className="title">
            <h2>Our Gallery</h2>
            <p>A glimpse of our journey</p>
          </Reveal>

          <div className="gallery">
            {GALLERY_ITEMS.map((item) => (
              <Reveal
                as="button"
                type="button"
                key={item.id}
                onClick={() => setSelectedImage(item)}
                aria-label={`View ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
}
