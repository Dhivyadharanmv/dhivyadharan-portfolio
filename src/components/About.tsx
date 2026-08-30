import { useGsapContext } from '../hooks/useGsapContext';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: '03', label: 'Selected Projects' },
  { value: '16', label: 'Tools & Technologies' },
  { value: '2028', label: 'Graduation Year' },
];

export default function About() {
  const scope = useGsapContext<HTMLElement>(({ scope }) => {
    gsap.from(scope.current!.querySelectorAll('.about-reveal'), {
      opacity: 0,
      y: 28,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 75%',
      },
    });
  });

  return (
    <section className="section about" id="about" ref={scope}>
      <div className="container">
        <div className="section-head about-reveal">
          <span className="eyebrow">( About / 01 )</span>
          <h2 className="headline">
            Technology gains value when it creates <em className="serif">clarity</em>.
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy about-reveal">
            <p>
              I'm Dhivyadharan M V, pursuing B.Tech in Artificial Intelligence
              &amp; Data Science at Kongu Engineering College, Perundurai. My
              strongest quality is problem-solving — understanding a system,
              simplifying it and building an answer that works.
            </p>
            <p>
              I combine technical reasoning with an expanding interest in
              graphic design, 3D design and animation.
            </p>
          </div>

          <dl className="about-stats about-reveal">
            {STATS.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <dt className="about-stat-value">{stat.value}</dt>
                <dd className="about-stat-label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
