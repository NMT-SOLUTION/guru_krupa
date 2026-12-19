import { Icon } from '../../../shared/components/BrandIcons';
import { toEmailHref, toPhoneHref } from '../../../shared/utils/formatters';

export default function TouchStrip({ contact, onOpenContact }) {
  return (
    <section className="touch" id="contact">
      <div className="container wrap">
        <div className="lead">
          <h2>Get in Touch</h2>
          <p>Let&apos;s build a stronger, more connected future together.</p>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => onOpenContact()}
          >
            Contact Us <Icon name="arrow" />
          </button>
        </div>

        <a className="item" href={toPhoneHref(contact.phone)}>
          <Icon name="phone" />
          <b>{contact.phone}</b>
          <small>Call Us Anytime</small>
        </a>

        <a className="item" href={toEmailHref(contact.email)}>
          <Icon name="mail" />
          <b>{contact.email}</b>
          <small>Drop Us an Email</small>
        </a>

        <div className="item">
          <Icon name="pin" />
          <b>{contact.location}</b>
          <small>Visit Our Office</small>
        </div>
      </div>
    </section>
  );
}
