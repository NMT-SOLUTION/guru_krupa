import { ABOUT } from '../data/siteData';
import { Icon } from './Icons';
import Reveal from './Reveal';

export default function AboutSection({ onOpenContact }) {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="pic">
          <img src={ABOUT.image} alt={ABOUT.imageAlt} loading="lazy" />
        </div>
        <Reveal className="text">
          <div className="eyebrow">{ABOUT.eyebrow}</div>
          <h2>
            {ABOUT.headingLine1}
            <br />
            {ABOUT.headingLine2}
          </h2>
          <p>{ABOUT.description}</p>
          <p className="promise">{ABOUT.promise}</p>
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
