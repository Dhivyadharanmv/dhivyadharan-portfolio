import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';

/**
 * Runs `setup` inside a gsap.context() scoped to `scope`.
 * All tweens/ScrollTriggers created inside are automatically
 * reverted (killed + listeners removed) on unmount, preventing leaks.
 */
export function useGsapContext<T extends HTMLElement>(
  setup: (context: { scope: RefObject<T | null> }) => void,
  deps: unknown[] = []
) {
  const scope = useRef<T | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => setup({ scope }), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
