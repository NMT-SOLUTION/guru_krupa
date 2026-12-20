import { Link } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';

export default function AboutSection({ about }) {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="pic">
          <ResponsiveImage
            mediaKey="about"
            customSrc={about.imageUrl}
            alt={about.imageAlt || about.headingLine1}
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
          <Link to="/about" className="btn btn-gold btn-sm">
            Know More <Icon name="arrow" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
