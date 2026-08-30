import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    setEnabled(isFinePointer && !reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const quickX = gsap.quickTo(dotRef.current, 'x', { duration: 0.35, ease: 'power3.out' });
    const quickY = gsap.quickTo(dotRef.current, 'y', { duration: 0.35, ease: 'power3.out' });

    function onMove(e: PointerEvent) {
      quickX(e.clientX);
      quickY(e.clientY);
    }

    function onOver(e: PointerEvent) {
      const target = e.target as HTMLElement;
      const cursorTarget = target.closest<HTMLElement>('[data-cursor]');
      if (cursorTarget) {
        dotRef.current?.classList.add('is-label');
        setLabel(cursorTarget.dataset.cursor || '');
        return;
      }
      if (target.closest('a, button, [role="tab"]')) {
        dotRef.current?.classList.add('is-hover');
      }
    }
    function onOut(e: PointerEvent) {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor]')) {
        dotRef.current?.classList.remove('is-label');
        setLabel('');
      }
      if (target.closest('a, button, [role="tab"]')) {
        dotRef.current?.classList.remove('is-hover');
      }
    }

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor" ref={dotRef} aria-hidden="true">
      {label && (
        <span className="custom-cursor-label" ref={labelRef}>
          {label}
        </span>
      )}
    </div>
  );
}
