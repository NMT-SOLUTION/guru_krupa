import { COMPANY } from '../data/siteData';
import { Icon } from './Icons';

export default function TouchStrip({ onOpenContact }) {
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

        <a className="item" href={COMPANY.phoneHref}>
          <Icon name="phone" />
          <b>{COMPANY.phone}</b>
          <small>Call Us Anytime</small>
        </a>

        <a className="item" href={COMPANY.emailHref}>
          <Icon name="mail" />
          <b>{COMPANY.email}</b>
          <small>Drop Us an Email</small>
        </a>

        <div className="item">
          <Icon name="pin" />
          <b>{COMPANY.location}</b>
          <small>Visit Our Office</small>
        </div>
      </div>
    </section>
  );
}
