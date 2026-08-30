import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsapContext } from '../hooks/useGsapContext';
import { journey } from '../data/skills';
import './Journey.css';

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const scope = useGsapContext<HTMLElement>(({ scope }) => {
    gsap.from(scope.current!.querySelectorAll('.journey-item'), {
      opacity: 0,
      x: -18,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 70%',
      },
    });
  });

  return (
    <section className="section journey" id="journey" ref={scope}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">( Journey / 04 )</span>
          <h2 className="headline">
            Learning by building <em className="serif">forward</em>.
          </h2>
        </div>

        <ol className="journey-list">
          {journey.map((item) => (
            <li className="journey-item" key={item.title}>
              <span className="journey-period">{item.period}</span>
              <div className="journey-body">
                <h3 className="journey-title">{item.title}</h3>
                <p className="journey-place">{item.place}</p>
              </div>
              <span className="tag journey-status">{item.status}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
