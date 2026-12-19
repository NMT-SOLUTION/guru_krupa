import { CLIENTS } from '../data/siteData';
import ClientLogo from './ClientLogos';
import Reveal from './Reveal';

export default function ClientsSection() {
  return (
    <section id="clients" className="clients-section">
      <div className="container">
        <Reveal className="title compact">
          <h2>Our Valued Clients</h2>
        </Reveal>

        <div className="clients">
          {CLIENTS.map((client) => (
            <Reveal key={client.id} className="client">
              <ClientLogo id={client.id} name={client.name} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
