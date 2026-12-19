import { Icon } from './Icons';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="eyebrow">Logistics &bull; Trading &bull; Travels</div>
        <h1>
          Connecting Markets.
          <br />
          <span>Creating Opportunities.</span>
        </h1>
        <p>One company, multiple services. Unlimited opportunities.</p>
        <div className="actions">
          <a href="#services" className="btn btn-gold">
            Explore Our Services <Icon name="arrow" />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Contact Us <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
