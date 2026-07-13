import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal — triggers a CSS reveal animation when the element
 * enters the viewport.
 *
 * @param {object} options
 * @param {number}  options.threshold  — 0-1, fraction visible before triggering (default 0.12)
 * @param {string}  options.rootMargin — IntersectionObserver rootMargin (default '0px 0px -40px 0px')
 * @param {boolean} options.once       — only animate once (default true)
 *
 * @returns {{ ref, isVisible }}
 */
export function useScrollReveal({
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px',
  once = false,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}
