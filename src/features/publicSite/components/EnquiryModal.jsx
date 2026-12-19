import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { clearEnquiryError } from '../publicSiteSlice';
import EnquiryForm from './EnquiryForm';

export default function EnquiryModal({
  isOpen,
  initialService,
  contact,
  services,
  onClose,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (isOpen) dispatch(clearEnquiryError());
  }, [isOpen, dispatch]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

        <EnquiryForm
          initialService={initialService}
          contact={contact}
          services={services}
        />
      </div>
    </div>
  );
}
