import { CLIENTS } from '../data/siteData';
import Reveal from './Reveal';

export default function ClientsSection() {
  return (
    <section id="clients">
      <div className="container">
        <Reveal className="title">
          <h2>Our Valued Clients</h2>
        </Reveal>

        <div className="clients">
          {CLIENTS.map((client) => (
            <Reveal key={client} className="client">
              {client}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
