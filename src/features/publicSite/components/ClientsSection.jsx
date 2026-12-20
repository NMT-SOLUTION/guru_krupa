import { ClientLogo } from '../../../shared/components/BrandIcons';
import Reveal from '../../../shared/components/Reveal';

export default function ClientsSection({ clients }) {
  return (
    <section id="clients" className="clients-section">
      <div className="container">
        <Reveal className="title compact">
          <h2>Our Valued Clients</h2>
        </Reveal>

        <div className="clients">
          {clients.map((client) => (
            <Reveal key={client.id || client.name} className="client">
              <ClientLogo
                id={client.presetKey}
                name={client.name}
                logoUrl={client.logoUrl}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
