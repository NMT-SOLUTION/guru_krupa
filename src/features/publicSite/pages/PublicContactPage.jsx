import { useOutletContext } from 'react-router-dom';
import {
  CONTACT_FAQS,
  REGIONAL_HUBS,
  SUPPORT_CHANNELS,
} from '../../../data/richContent';
import { Icon } from '../../../shared/components/BrandIcons';
import FaqAccordion from '../../../shared/components/FaqAccordion';
import FeatureGrid from '../../../shared/components/FeatureGrid';
import SectionHeader from '../../../shared/components/SectionHeader';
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
    description: `Reach Gurukrupa Global Trading customer care at ${contact.phone} or ${contact.email} in ${contact.location}. Submit an enquiry online or visit our Pune hubs.`,
  });

  const mapSrc = resolveSafeMapEmbedSrc(contact);

  return (
    <>
      <PageBanner
        eyebrow="Customer Care & Support"
        title="Contact Us"
        subtitle="Connect directly with our Pune headquarters, dispatch control desk, trade advisors, or corporate travel team — zero bots, real human response."
        contact={contact}
      />

      {/* 1. Dedicated Support Channels Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Direct Escalation"
            title="Four Specialized Desks Ready to Help"
            subtitle="Choose the channel that matches your requirement — every enquiry is logged and tracked against our 4-hour response SLA."
          />
          <FeatureGrid items={SUPPORT_CHANNELS} columns={4} />
        </div>
      </section>

      {/* 2. Contact Details, Interactive Map & Online Encrypted Enquiry Form */}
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
                  <p>
                    Direct phone line for instant transport quotes, urgent
                    dispatches &amp; corporate travel support.
                  </p>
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
                  <p>
                    Send RFQs, shipping manifests, vendor profiles, or annual
                    AMC tender scopes.
                  </p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-ico">
                  <Icon name="pin" />
                </div>
                <div>
                  <span className="contact-info-label">Registered Office &amp; Hours</span>
                  <h3>{contact.location}</h3>
                  <p>{contact.address || contact.location}</p>
                  <p className="gk-hours-note">
                    <strong>Office Hours:</strong> Mon–Sat, 09:00 AM – 07:30 PM IST
                    <br />
                    <strong>Fleet Dispatch &amp; Travel Desk:</strong> 24/7 Active
                  </p>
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
              <h2>Send Us a Detailed Requirement</h2>
              <p className="contact-form-lead">
                Tell us what you need moved, stored, sourced, traveled, or
                managed. Your contact data is encrypted in transit and at rest
                using AES-256-GCM protection.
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

      {/* 3. Regional Hubs & Corridors Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Regional Network"
            title="Our Hubs & Operating Corridors"
            subtitle="Strategically connected across Pune’s industrial belts, Mumbai seaports, and pan-India highway corridors."
          />
          <FeatureGrid items={REGIONAL_HUBS} columns={2} />
        </div>
      </section>

      {/* 4. Contact & Support FAQs */}
      <section className="gk-home-section gk-section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow="Before You Reach Out"
            title="Contact & Support FAQs"
            subtitle="Quick answers on response SLAs, warehouse tours, and data privacy."
          />
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>
    </>
  );
}
