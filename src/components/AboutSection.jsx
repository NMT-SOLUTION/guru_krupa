import { ABOUT } from '../data/siteData';
import { Icon } from './Icons';
import Reveal from './Reveal';

export default function AboutSection() {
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
          <div className="values">
            {ABOUT.values.map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>
          <p>{ABOUT.promise}</p>
          <a href="#contact" className="btn btn-gold btn-sm">
            Know More <Icon name="arrow" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
