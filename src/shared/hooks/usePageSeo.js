import { useEffect } from 'react';

function setMetaTag(name, content, attr = 'name') {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo({ title, description, noIndex = false }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      setMetaTag('og:title', title, 'property');
    }
    if (description) {
      setMetaTag('description', description, 'name');
      setMetaTag('og:description', description, 'property');
    }
    setMetaTag('robots', noIndex ? 'noindex, nofollow' : 'index, follow', 'name');
  }, [title, description, noIndex]);
}
