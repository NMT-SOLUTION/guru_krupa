import { Icon } from '../../../shared/components/BrandIcons';
import Reveal from '../../../shared/components/Reveal';
import { resolveAboutImage } from '../../../shared/utils/mediaPresets';

export default function AboutSection({ about, onOpenContact }) {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="pic">
          <img
            src={resolveAboutImage(about.imageUrl)}
            alt={about.imageAlt || about.headingLine1}
            loading="lazy"
          />
        </div>
        <Reveal className="text">
          <div className="eyebrow">{about.eyebrow}</div>
          <h2>
            {about.headingLine1}
            <br />
            {about.headingLine2}
          </h2>
          <p>{about.description}</p>
          <p className="promise">{about.promise}</p>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => onOpenContact()}
          >
            Know More <Icon name="arrow" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
