import { useEffect, useState } from 'react';
import { COMPANY, SERVICES } from '../data/siteData';
import { Icon } from './Icons';

export default function EnquiryModal({ isOpen, initialService, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: initialService || SERVICES[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: initialService || SERVICES[0].title,
      }));
      setSubmitted(false);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: initialService || SERVICES[0].title,
      message: '',
    });
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiryModalTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Close enquiry dialog"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="modal-head">
          <span className="modal-kicker">Gurukrupa Global Trading</span>
          <h3 id="enquiryModalTitle">Send an Enquiry</h3>
          <p>
            Tell us what you need moved, stored, sourced or managed, and our
            team in {COMPANY.location} will get back to you promptly.
          </p>
        </div>

        <form id="enquiry" noValidate onSubmit={handleSubmit}>
          <div className="row">
            <label>
              Full name
              <input
                id="f-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Your name"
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
                placeholder="+91 98765 43210"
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
                placeholder="you@company.com"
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

          <div className="modal-actions">
            <button className="btn btn-gold" type="submit">
              Send Enquiry <Icon name="arrow" />
            </button>
            <a href={COMPANY.phoneHref} className="modal-call">
              <Icon name="phone" /> {COMPANY.phone}
            </a>
          </div>

          {submitted && (
            <p className="form-note" id="formNote" role="status">
              Thank you! Your enquiry has been recorded. Our team will reach out
              shortly.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
