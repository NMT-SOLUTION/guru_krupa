import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollY = window.scrollY;
      const offsetY = scrollY + 120;

      let currentId = sectionIds[0] || 'home';
      let currentTop = -Infinity;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offsetY && el.offsetTop >= currentTop) {
          currentTop = el.offsetTop;
          currentId = id;
        }
      }

      setActiveId(currentId);
      setShowToTop(scrollY > 500);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return { activeId, showToTop };
}
