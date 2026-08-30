import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Loader.css';

interface LoaderProps {
  onDone: () => void;
}

export default function Loader({ onDone }: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      // Skip almost entirely — brief blank frame, then reveal.
      const t = setTimeout(() => {
        setVisible(false);
        onDone();
      }, 150);
      return () => clearTimeout(t);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onDone();
      },
    });

    tl.set(lineRef.current, { scaleX: 0, transformOrigin: 'left center' })
      .to(lineRef.current, {
        scaleX: 1,
        duration: 0.75,
        ease: 'power2.inOut',
      })
      .to(
        '.loader-mark, .loader-sub',
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.06 },
        0
      )
      .to(rootRef.current, {
        yPercent: -100,
        duration: 0.55,
        ease: 'power3.inOut',
        delay: 0.05,
      });

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div className="loader" ref={rootRef} role="status" aria-live="polite">
      <div className="loader-inner">
        <p className="loader-mark">D—MV</p>
        <p className="loader-sub">Loading creative intelligence</p>
        <div className="loader-track">
          <div className="loader-line" ref={lineRef} />
        </div>
      </div>
      <span className="visually-hidden">Loading portfolio</span>
    </div>
  );
}
