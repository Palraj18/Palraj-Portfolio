import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Tracks the active navigation section reliably via IntersectionObserver (zero scroll-time
 * getBoundingClientRect loops) plus a click/hash lock so programmatic smooth scrolling
 * never flickers across intermediate sections.
 */
export function useActiveSection(navSectionIds, defaultId = 'home') {
  const initialHash =
    typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
  const initialActive = navSectionIds.includes(initialHash) ? initialHash : defaultId;

  const [activeId, setActiveId] = useState(initialActive);
  const lockUntilRef = useRef(0);
  const activeIdRef = useRef(initialActive);
  const intersectingRef = useRef(new Set());

  const setActiveSafe = useCallback((id) => {
    if (activeIdRef.current !== id) {
      activeIdRef.current = id;
      setActiveId(id);
    }
  }, []);

  const selectSection = useCallback(
    (id) => {
      if (!navSectionIds.includes(id)) return;
      lockUntilRef.current = performance.now() + 900;
      setActiveSafe(id);

      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`);
      }
    },
    [navSectionIds, setActiveSafe]
  );

  // Scroll cleanly to initial URL hash (e.g. /#projects) on cold load / refresh
  useEffect(() => {
    const hashId = window.location.hash.replace('#', '');
    if (!hashId) return;

    const target = document.getElementById(hashId);
    if (!target) return;

    if (navSectionIds.includes(hashId)) {
      lockUntilRef.current = performance.now() + 900;
      setActiveSafe(hashId);
    }

    const raf = requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, [navSectionIds, setActiveSafe]);

  // Observe nav sections in an upper-middle viewport band without reading layout on scroll
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const elements = navSectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const pickActiveFromSet = () => {
      if (performance.now() < lockUntilRef.current) return;
      if (window.scrollY <= 36) {
        setActiveSafe(defaultId);
        return;
      }

      const visibleIds = navSectionIds.filter((id) =>
        intersectingRef.current.has(id)
      );
      if (visibleIds.length > 0) {
        setActiveSafe(visibleIds[visibleIds.length - 1]);
      }
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            intersectingRef.current.add(id);
          } else {
            intersectingRef.current.delete(id);
          }
        }
        pickActiveFromSet();
      },
      {
        rootMargin: '-32% 0px -67% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => sectionObserver.observe(el));

    // Bottom sentinel so reaching the footer/end of page activates the final nav item ('contact')
    const footerEl = document.querySelector('footer');
    let footerObserver = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          if (performance.now() < lockUntilRef.current) return;
          if (entries[0]?.isIntersecting) {
            setActiveSafe(navSectionIds[navSectionIds.length - 1]);
          }
        },
        { threshold: 0.25 }
      );
      footerObserver.observe(footerEl);
    }

    const onHashChange = () => {
      const hashId = window.location.hash.replace('#', '');
      if (navSectionIds.includes(hashId)) {
        lockUntilRef.current = performance.now() + 900;
        setActiveSafe(hashId);
      }
    };

    const onScrollEnd = () => {
      if (performance.now() >= lockUntilRef.current) {
        pickActiveFromSet();
      }
    };

    window.addEventListener('hashchange', onHashChange, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });

    return () => {
      sectionObserver.disconnect();
      if (footerObserver) footerObserver.disconnect();
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('scrollend', onScrollEnd);
    };
  }, [navSectionIds, defaultId, setActiveSafe]);

  return [activeId, selectSection];
}
