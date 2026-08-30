import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './LayeredHero.css';

export default function LayeredHero() {
  const bgNameRef = useRef<HTMLDivElement>(null);
  const fgNameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  // Pointer + scroll parallax across the three depth layers
  useEffect(() => {
    if (reducedMotion) return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;

    const quickBgX = gsap.quickTo(bgNameRef.current, 'x', { duration: 0.9, ease: 'power2.out' });
    const quickBgY = gsap.quickTo(bgNameRef.current, 'y', { duration: 0.9, ease: 'power2.out' });
    const quickFgX = gsap.quickTo(fgNameRef.current, 'x', { duration: 0.7, ease: 'power2.out' });
    const quickFgY = gsap.quickTo(fgNameRef.current, 'y', { duration: 0.7, ease: 'power2.out' });
    const quickPortraitX = gsap.quickTo(portraitRef.current, 'x', { duration: 0.8, ease: 'power2.out' });
    const quickPortraitY = gsap.quickTo(portraitRef.current, 'y', { duration: 0.8, ease: 'power2.out' });

    function onMove(e: PointerEvent) {
      if (isCoarse) return;
      const relX = (e.clientX / window.innerWidth - 0.5) * 2;
      const relY = (e.clientY / window.innerHeight - 0.5) * 2;
      quickBgX(relX * 10);
      quickBgY(relY * 6);
      quickFgX(relX * -16);
      quickFgY(relY * -9);
      quickPortraitX(relX * -6);
      quickPortraitY(relY * -4);
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        gsap.set(bgNameRef.current, { '--scrollY': y * 0.12 } as gsap.TweenVars);
        gsap.set(fgNameRef.current, { '--scrollY': y * 0.22 } as gsap.TweenVars);
        gsap.set(portraitRef.current, { '--scrollY': y * 0.16 } as gsap.TweenVars);
        ticking = false;
      });
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-meta-item', {
        opacity: 0,
        y: 12,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.9,
        ease: 'power2.out',
      });
      gsap.from(['.hero-message', '.hero-buttons', '.hero-identity', '.hero-badge'], {
        opacity: 0,
        y: 16,
        duration: 0.8,
        stagger: 0.08,
        delay: 1.05,
        ease: 'power2.out',
      });
      gsap.from([bgNameRef.current, fgNameRef.current], {
        opacity: 0,
        scale: 0.97,
        duration: 1,
        delay: 0.6,
        ease: 'power3.out',
      });
      gsap.from(portraitRef.current, {
        opacity: 0,
        scale: 1.08,
        clipPath: 'inset(8% round 4px)',
        duration: 1.1,
        delay: 0.45,
        ease: 'power3.out',
      });
      gsap.from('.hero-message .reveal-mask > span', {
        yPercent: 110,
        duration: 0.9,
        delay: 1.1,
        ease: 'power3.out',
      });
      gsap.from('.hero-role-pill', {
        opacity: 0,
        y: 14,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1,
        delay: 1.3,
        ease: 'back.out(1.6)',
      });
      gsap.from('.hero-sparkle', {
        opacity: 0,
        scale: 0,
        duration: 0.7,
        stagger: 0.15,
        delay: 1.5,
        ease: 'back.out(2)',
      });

      if (!reducedMotion) {
        gsap.to('.hero-sparkle--a', {
          rotate: 18,
          y: -8,
          duration: 3.2,
          delay: 2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
        gsap.to('.hero-sparkle--b', {
          rotate: -14,
          y: 6,
          duration: 2.6,
          delay: 2.3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero on-dark" id="hero" ref={sectionRef} aria-label="Introduction">
      <span className="hero-sparkle hero-sparkle--a" aria-hidden="true">
        <SparkleIcon />
      </span>
      <span className="hero-sparkle hero-sparkle--b" aria-hidden="true">
        <SparkleIcon />
      </span>
      <span className="hero-tick" aria-hidden="true" />

      <div className="hero-meta hero-meta--top">
        <span className="hero-meta-item">AI &amp; DATA SCIENCE</span>
        <span className="hero-meta-item">ERODE, INDIA</span>
        <span className="hero-meta-item">2026</span>
      </div>

      <div className="hero-name-stage">
        <div className="hero-name hero-name--bg" ref={bgNameRef} aria-hidden="true">
          DHIVYADHARAN
        </div>

        <div className="hero-name hero-name--fg" ref={fgNameRef}>
          <h1 className="visually-hidden">
            Dhivyadharan M V — AI &amp; Data Science Engineer, Erode, India
          </h1>
          <span aria-hidden="true">DHIVYADHARAN</span>
        </div>

        <div className="hero-portrait" ref={portraitRef}>
          <img
            src="/portrait.jpg"
            alt="Portrait of Dhivyadharan M V"
            width={900}
            height={1599}
            loading="eager"
            fetchPriority="high"
          />

          <div className="hero-role-pills">
            <span className="hero-role-pill">AI Engineer</span>
            <span className="hero-role-pill">Data Scientist</span>
          </div>
        </div>
      </div>

      <div className="hero-lower">
        <p className="hero-message">
          <span className="reveal-mask">
            <span>
              Building intelligent systems where AI, data, software and
              <em className="serif"> creative technology</em> meet.
            </span>
          </span>
        </p>

        <div className="hero-buttons">
          <a href="#work" className="btn btn-primary">
            Explore My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="hero-identity">
          <p className="hero-identity-name">DHIVYADHARAN M V</p>
          <p className="hero-identity-role">AI Engineer in the making</p>
        </div>
      </div>

      <div className="hero-badge">
        <span className="hero-badge-dot" aria-hidden="true" />
        Available for internships &amp; collaborations
      </div>
    </section>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 2C20.8 12 27.2 18.4 38 20C27.2 21.6 20.8 28 20 38C19.2 28 12.8 21.6 2 20C12.8 18.4 19.2 12 20 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
