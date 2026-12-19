import { useState } from 'react';
import { COMPANY, SERVICES } from '../data/siteData';
import { Icon } from './Icons';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: SERVICES[0].title,
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) {
      setSubmitted(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  }

  return (
    <section className="contact" id="contact">
      <div className="container wrap">
        <Reveal className="card">
          <h3>Talk to our team</h3>
          <p>
            Tell us what you need moved, stored, sourced or managed, and
            we&apos;ll get back to you with a plan.
          </p>
          <ul>
            <li>
              <Icon name="phone" />
              <div>
                <b>{COMPANY.phone}</b>
              </div>
            </li>
            <li>
              <Icon name="mail" />
              <div>
                <b>{COMPANY.email}</b>
              </div>
            </li>
            <li>
              <Icon name="pin" />
              <div>
                <b>{COMPANY.location}</b>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal
          as="form"
          id="enquiry"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="row">
            <label>
              Full name
              <input
                id="f-name"
                name="name"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
              />
            </label>
            <label>
              Phone
              <input
                id="f-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                pattern="[0-9+ ]{10,15}"
                value={formData.phone}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="row">
            <label>
              Email
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
              />
            </label>
            <label>
              Service
              <select
                id="f-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Message
            <textarea
              id="f-message"
              name="message"
              placeholder="Tell us about your requirement"
              value={formData.message}
              onChange={handleChange}
            />
          </label>

          <button className="btn btn-gold" type="submit">
            Send Enquiry <Icon name="arrow" />
          </button>

          {submitted && (
            <p className="form-note" id="formNote" role="status">
              Thanks, your enquiry is ready. Connect this form to your email or
              backend to receive it.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
