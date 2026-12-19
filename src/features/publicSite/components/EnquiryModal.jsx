import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../../shared/components/BrandIcons';
import { toPhoneHref } from '../../../shared/utils/formatters';
import { clearEnquiryError, submitPublicEnquiry } from '../publicSiteSlice';

export default function EnquiryModal({
  isOpen,
  initialService,
  contact,
  services,
  onClose,
}) {
  const dispatch = useDispatch();
  const { enquirySubmitting, enquiryError } = useSelector(
    (state) => state.publicSite
  );

  const defaultService = initialService || services[0]?.title || 'General Enquiry';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService,
    message: '',
    consent: true,
    website: '', // Anti-bot honeypot field
  });
  const [submittedMsg, setSubmittedMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: initialService || services[0]?.title || 'General Enquiry',
      }));
      setSubmittedMsg('');
      dispatch(clearEnquiryError());
    }
  }, [isOpen, initialService, services, dispatch]);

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
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (submittedMsg) setSubmittedMsg('');
    if (enquiryError) dispatch(clearEnquiryError());
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const result = await dispatch(submitPublicEnquiry(formData));
    if (submitPublicEnquiry.fulfilled.match(result)) {
      setSubmittedMsg(
        result.payload?.message ||
          'Thank you! Your enquiry has been securely received.'
      );
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: defaultService,
        message: '',
        consent: true,
        website: '',
      });
    }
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
            team in {contact.location} will get back to you promptly.
          </p>
        </div>

        <form id="enquiry" noValidate onSubmit={handleSubmit}>
          {/* Hidden honeypot input to block automated spam bots */}
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
            aria-hidden="true"
          />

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
                {services.map((service) => (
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

          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              marginTop: '0.5rem',
              fontSize: '0.82rem',
              color: '#475569',
            }}
          >
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              required
              style={{ width: 'auto', marginTop: '3px' }}
            />
            <span>
              I agree to Gurukrupa Global Trading securely storing and
              processing my contact details solely to respond to this enquiry
              (encrypted at rest under our privacy policy).
            </span>
          </label>

          <div className="modal-actions">
            <button
              className="btn btn-gold"
              type="submit"
              disabled={enquirySubmitting}
            >
              {enquirySubmitting ? 'Sending...' : 'Send Enquiry'}{' '}
              <Icon name="arrow" />
            </button>
            <a href={toPhoneHref(contact.phone)} className="modal-call">
              <Icon name="phone" /> {contact.phone}
            </a>
          </div>

          {enquiryError && (
            <p
              className="form-note"
              style={{ color: '#b91c1c', background: '#fef2f2' }}
              role="alert"
            >
              {enquiryError}
            </p>
          )}

          {submittedMsg && (
            <p className="form-note" id="formNote" role="status">
              {submittedMsg}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
