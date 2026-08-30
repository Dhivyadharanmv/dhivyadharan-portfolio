import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsapContext } from '../hooks/useGsapContext';
import { projects } from '../data/projects';
import './ProjectShowcase.css';

gsap.registerPlugin(ScrollTrigger);

function GeometricMark({ accent }: { accent: 'lime' | 'violet' | 'cyan' }) {
  return (
    <svg
      className={`project-mark project-mark--${accent}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="70" fill="none" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="46" fill="none" strokeWidth="1" opacity="0.6" />
      <line x1="100" y1="16" x2="100" y2="184" strokeWidth="0.6" opacity="0.4" />
      <line x1="16" y1="100" x2="184" y2="100" strokeWidth="0.6" opacity="0.4" />
      <circle cx="100" cy="30" r="4" />
    </svg>
  );
}

export default function ProjectShowcase() {
  const scope = useGsapContext<HTMLElement>(() => {
    const cards = gsap.utils.toArray<HTMLElement>('.project-card');
    const mm = gsap.matchMedia();

    mm.add('(min-width: 861px)', () => {
      cards.forEach((card, i) => {
        gsap.fromTo(
          card.querySelector('.project-card-inner'),
          { yPercent: i === 0 ? 0 : 6, opacity: i === 0 ? 1 : 0.4 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 40%',
              scrub: 0.6,
            },
          }
        );
      });
    });

    // Masked title reveal
    gsap.utils.toArray<HTMLElement>('.project-title-anim').forEach((mask) => {
      const inner = mask.firstElementChild;
      if (!inner) return;
      gsap.fromTo(
        inner,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: mask, start: 'top 88%' },
        }
      );
    });

    // Subtle scale on the abstract mark as its card scrolls through view —
    // stands in for "image scaling" since no photography is used.
    gsap.utils.toArray<HTMLElement>('.project-mark').forEach((mark) => {
      gsap.fromTo(
        mark,
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: mark.closest('.project-card'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });

    // Large background number drifts slightly for depth
    gsap.utils.toArray<HTMLElement>('.project-card-bignum').forEach((num) => {
      gsap.fromTo(
        num,
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: num.closest('.project-card'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    });

    return () => mm.revert();
  });

  return (
    <section className="section work" id="work" ref={scope}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">( Selected Work / 02 )</span>
          <h2 className="headline">
            Projects with something <em className="serif">at stake</em>.
          </h2>
        </div>
      </div>

      <div className="project-stack">
        {projects.map((project, i) => (
          <article
            className={`project-card ${i % 2 === 1 ? 'project-card--alt' : ''}`}
            key={project.slug}
            style={{ ['--stack-top' as string]: `${6 + i * 2.5}vh` }}
          >
            <div className={`project-card-inner project-card-inner--${project.accent}`}>
              <span className="project-card-bignum" aria-hidden="true">
                {project.number}
              </span>

              <div className="container project-card-grid">
                <div className="project-card-meta">
                  <span className="project-card-number">{project.number}</span>
                  <span className="project-card-category">{project.category}</span>
                  <span className="project-card-year">{project.year}</span>
                </div>

                <h3 className="project-card-title project-title-anim reveal-mask">
                  <span>{project.name}</span>
                </h3>

                <p className="project-card-desc">{project.description}</p>

                <ul className="project-card-tags" aria-label="Technologies used">
                  {project.tech.map((t) => (
                    <li className="tag" key={t}>
                      {t}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/projects/${project.slug}`}
                  className="btn btn-outline project-card-link"
                  data-cursor="View"
                >
                  View Project
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <GeometricMark accent={project.accent} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
