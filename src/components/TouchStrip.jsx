import { COMPANY } from '../data/siteData';
import { Icon } from './Icons';

export default function TouchStrip() {
  return (
    <section className="touch">
      <div className="container wrap">
        <div className="lead">
          <h2>Get in Touch</h2>
          <p>Let&apos;s build a stronger, more connected future together.</p>
          <a href="#contact" className="btn btn-gold btn-sm">
            Contact Us <Icon name="arrow" />
          </a>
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
