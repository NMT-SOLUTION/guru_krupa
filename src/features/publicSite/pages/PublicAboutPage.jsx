import { useOutletContext } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import Reveal from '../../../shared/components/Reveal';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { resolveAboutImage } from '../../../shared/utils/mediaPresets';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicAboutPage() {
  const { data, openContact } = useOutletContext();
  const { about, contact, settings } = data;

  usePageSeo({
    title: `About Us | ${settings.fullName}`,
    description: about.description,
  });

  return (
    <>
      <PageBanner
        eyebrow={about.eyebrow}
        title="About Us"
        subtitle={`${about.headingLine1} ${about.headingLine2}`}
        contact={contact}
        onOpenContact={openContact}
      />

      <section className="subpage-section">
        <div className="container">
          <div className="about-detail-grid">
            <Reveal className="about-detail-img">
              <img
                src={resolveAboutImage(about.imageUrl)}
                alt={about.imageAlt || settings.fullName}
              />
            </Reveal>

            <Reveal className="about-detail-copy">
              <span className="subpage-kicker">{about.eyebrow}</span>
              <h2>
                {about.headingLine1} {about.headingLine2}
              </h2>
              <p>{about.description}</p>
              <blockquote className="about-promise-box">
                {about.promise}
              </blockquote>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => openContact()}
              >
                Partner With Us <Icon name="arrow" />
              </button>
            </Reveal>
          </div>

          <div className="mv-grid">
            <Reveal className="mv-card">
              <div className="mv-ico">
                <Icon name="shield" />
              </div>
              <h3>Our Mission</h3>
              <p>
                {about.mission ||
                  'To deliver seamless, reliable, and cost-effective multi-sector business solutions with unwavering commitment to quality.'}
              </p>
            </Reveal>

            <Reveal className="mv-card">
              <div className="mv-ico">
                <Icon name="ship" />
              </div>
              <h3>Our Vision</h3>
              <p>
                {about.vision ||
                  "To be India's most trusted integrated trading, logistics, and corporate services partner connecting global markets."}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
