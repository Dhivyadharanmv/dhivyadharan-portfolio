import { useEffect } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

let lenisInstance: Lenis | null = null;

export function getLenis() {
  return lenisInstance;
}

/**
 * Initialises Lenis smooth scrolling for the app's lifetime.
 * Disabled entirely when the user prefers reduced motion —
 * native scrolling takes over automatically.
 */
export function useLenis() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.remove('has-lenis');
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      // Never hijack native scrollbar or block anchor jumps
    });

    lenisInstance = lenis;
    document.documentElement.classList.add('has-lenis');

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Pause when tab hidden to save cycles
    function handleVisibility() {
      if (document.hidden) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      lenis.destroy();
      lenisInstance = null;
      document.documentElement.classList.remove('has-lenis');
    };
  }, [reducedMotion]);
}
