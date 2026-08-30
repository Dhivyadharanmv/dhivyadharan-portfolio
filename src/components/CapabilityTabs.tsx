import { useRef, useState } from 'react';
import gsap from 'gsap';
import { capabilities } from '../data/skills';
import './CapabilityTabs.css';

export default function CapabilityTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  function switchTab(index: number) {
    if (index === active) return;
    setActive(index);
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      );
    }
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    let next = index;
    if (e.key === 'ArrowRight') next = (index + 1) % capabilities.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + capabilities.length) % capabilities.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = capabilities.length - 1;
    else return;

    e.preventDefault();
    switchTab(next);
    tabRefs.current[next]?.focus();
  }

  const current = capabilities[active];

  return (
    <section className="section capabilities" id="capabilities">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">( Capabilities / 03 )</span>
          <h2 className="headline">
            One system. Three <em className="serif">disciplines</em>.
          </h2>
        </div>

        <div className="cap-tabs">
          <div className="cap-tablist" role="tablist" aria-label="Capabilities">
            {capabilities.map((cap, i) => (
              <button
                key={cap.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${cap.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${cap.id}`}
                tabIndex={active === i ? 0 : -1}
                className={`cap-tab ${active === i ? 'is-active' : ''}`}
                onClick={() => switchTab(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="cap-tab-number">{cap.number}</span>
                <span className="cap-tab-label">{cap.label}</span>
              </button>
            ))}
          </div>

          <div
            className="cap-panel"
            ref={panelRef}
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
          >
            <p className="cap-panel-text">{current.text}</p>

            <div className="cap-panel-cols">
              <ul className="cap-panel-items">
                {current.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <ul className="cap-panel-tools" aria-label="Tools">
                {current.tools.map((tool) => (
                  <li className="tag" key={tool}>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
