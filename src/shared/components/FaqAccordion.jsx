import { useState } from 'react';
import { Icon } from './BrandIcons';

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="gk-faq-grid">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.q}
            className={`gk-faq-item${isOpen ? ' is-open' : ''}`}
          >
            <button
              type="button"
              className="gk-faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{faq.q}</span>
              <Icon name="down" className="i gk-faq-chevron" />
            </button>
            {isOpen && <div className="gk-faq-body">{faq.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
