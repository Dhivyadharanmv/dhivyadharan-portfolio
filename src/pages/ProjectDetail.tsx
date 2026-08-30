import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { getAdjacentProject, getProjectBySlug } from '../data/projects';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.name} — Dhivyadharan M V`;

    const metaDesc = document.querySelector('meta[name="description"]');
    const original = metaDesc?.getAttribute('content') ?? '';
    metaDesc?.setAttribute('content', project.description);

    window.scrollTo({ top: 0, behavior: 'auto' });

    const ctx = gsap.context(() => {
      gsap.from('.pd-reveal', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, rootRef);

    return () => {
      ctx.revert();
      metaDesc?.setAttribute('content', original);
    };
  }, [project]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const next = getAdjacentProject(project.slug);

  return (
    <main id="main-content" className="pd" ref={rootRef}>
      <div className={`pd-hero on-dark pd-hero--${project.accent}`}>
        <div className="container pd-hero-inner">
          <Link to="/#work" className="pd-back pd-reveal">
            ← Back to projects
          </Link>

          <div className="pd-meta pd-reveal">
            <span className="tag">{project.category}</span>
            <span className="tag">{project.year}</span>
            <span className="tag">{project.status}</span>
          </div>

          <h1 className="pd-title pd-reveal">{project.name}</h1>
          {project.fullTitle && (
            <p className="pd-fulltitle pd-reveal">{project.fullTitle}</p>
          )}
        </div>
      </div>

      <div className="container pd-body">
        <div className="pd-grid">
          <section className="pd-block pd-reveal" aria-labelledby="pd-summary">
            <h2 id="pd-summary" className="pd-block-label">
              Summary
            </h2>
            <p>{project.description}</p>
          </section>

          <section className="pd-block pd-reveal" aria-labelledby="pd-challenge">
            <h2 id="pd-challenge" className="pd-block-label">
              Challenge
            </h2>
            <p>{project.challenge}</p>
          </section>

          <section className="pd-block pd-reveal" aria-labelledby="pd-system">
            <h2 id="pd-system" className="pd-block-label">
              Proposed System
            </h2>
            <p>{project.system}</p>
          </section>

          <section className="pd-block pd-reveal" aria-labelledby="pd-value">
            <h2 id="pd-value" className="pd-block-label">
              Practical Value
            </h2>
            <p>{project.value}</p>
          </section>
        </div>

        <div className="pd-side">
          <section className="pd-block pd-reveal" aria-labelledby="pd-features">
            <h2 id="pd-features" className="pd-block-label">
              Core Features
            </h2>
            <ul className="pd-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="pd-block pd-reveal" aria-labelledby="pd-tech">
            <h2 id="pd-tech" className="pd-block-label">
              Technology Stack
            </h2>
            <ul className="pd-tags" aria-label="Technologies used">
              {project.tech.map((t) => (
                <li className="tag" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <nav className="pd-next" aria-label="Next project">
        <Link to={`/projects/${next.slug}`} className="pd-next-link">
          <span className="pd-next-label">Next Project</span>
          <span className="pd-next-title">{next.name} →</span>
        </Link>
      </nav>
    </main>
  );
}
