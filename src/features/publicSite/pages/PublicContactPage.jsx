import { useOutletContext } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { toEmailHref, toPhoneHref } from '../../../shared/utils/formatters';
import EnquiryForm from '../components/EnquiryForm';
import PageBanner from '../components/PageBanner';

function resolveSafeMapEmbedSrc(contact) {
  const raw = String(contact?.mapEmbedUrl || '').trim();
  if (raw.startsWith('https://www.google.com/maps/embed')) {
    return raw;
  }
  const queryText = encodeURIComponent(
    contact?.address || contact?.location || 'Pune, Maharashtra, India'
  );
  return `https://maps.google.com/maps?q=${queryText}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export default function PublicContactPage() {
  const { data } = useOutletContext();
  const { contact, services, settings } = data;

  usePageSeo({
    title: `Contact & Support | ${settings.fullName}`,
    description: `Reach Gurukrupa Global Trading customer care at ${contact.phone} or ${contact.email} in ${contact.location}. Submit an enquiry online.`,
  });

  const mapSrc = resolveSafeMapEmbedSrc(contact);

  return (
    <>
      <PageBanner
        eyebrow="Customer Care & Support"
        title="Contact Us"
        subtitle="Reach our Pune support desk directly by phone, email, or the secure online enquiry form below."
        contact={contact}
      />

      <section className="subpage-section">
        <div className="container">
          <div className="contact-page-grid">
            <div className="contact-info-col">
              <div className="contact-info-card">
                <div className="contact-info-ico">
                  <Icon name="phone" />
                </div>
                <div>
                  <span className="contact-info-label">Customer Care</span>
                  <h3>{contact.phone}</h3>
                  <p>Direct support for quotes, dispatches &amp; corporate desks.</p>
                  <a
                    href={toPhoneHref(contact.phone)}
                    className="btn btn-gold btn-sm"
                  >
                    <Icon name="phone" /> Call Now
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-ico">
                  <Icon name="mail" />
                </div>
                <div>
                  <span className="contact-info-label">Business Email</span>
                  <h3>
                    <a href={toEmailHref(contact.email)}>{contact.email}</a>
                  </h3>
                  <p>Send RFQs, shipping manifests, or partnership inquiries.</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-ico">
                  <Icon name="pin" />
                </div>
                <div>
                  <span className="contact-info-label">Registered Office</span>
                  <h3>{contact.location}</h3>
                  <p>{contact.address || contact.location}</p>
                </div>
              </div>

              <div className="contact-map-card">
                <iframe
                  title={`${settings.fullName} Office Location Map`}
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="contact-form-card">
              <span className="subpage-kicker">Online Enquiry</span>
              <h2>Send Us a Message</h2>
              <p className="contact-form-lead">
                Tell us what you need moved, stored, sourced or managed. Your
                submission is encrypted in transit and at rest.
              </p>
              <EnquiryForm
                contact={contact}
                services={services}
                showCallLink={false}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
