import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsapContext } from './useGsapContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies a masked reveal to every `.reveal-mask` element within scope:
 * each is clipped by overflow-hidden in CSS, and its (already-wrapped)
 * inner content is animated up from below the mask on scroll-in —
 * giving the "line reveal" effect used for headings and key copy.
 */
export function useRevealOnScroll<T extends HTMLElement>(selector = '.reveal-mask') {
  return useGsapContext<T>(({ scope }) => {
    const masks = scope.current!.querySelectorAll(selector);
    masks.forEach((mask, i) => {
      const inner = mask.firstElementChild;
      if (!inner) return;
      gsap.fromTo(
        inner,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: i * 0.06,
          scrollTrigger: {
            trigger: mask,
            start: 'top 88%',
          },
        }
      );
    });
  });
}
