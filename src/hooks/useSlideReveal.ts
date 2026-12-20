import { useEffect, useState, RefObject } from 'react';

export function useSlideReveal(ref: RefObject<HTMLElement | null>): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setActive(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          setActive(true);
        } else if (entry.intersectionRatio === 0) {
          setActive(false);
        }
      },
      { threshold: [0, 0.4] }
    );

    observer.observe(el);

    const safetyTimer = window.setTimeout(() => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setActive(true);
        }
      }
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [ref]);

  return active;
}
