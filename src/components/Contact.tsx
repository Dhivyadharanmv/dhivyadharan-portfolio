import { socials } from '../data/skills';
import { useMagnetic } from '../hooks/useMagnetic';
import './Contact.css';

export default function Contact() {
  const emailMagnet = useMagnetic<HTMLAnchorElement>(0.15);

  return (
    <section className="contact on-dark" id="contact" aria-labelledby="contact-heading">
      <span className="contact-bg-text" aria-hidden="true">
        LET'S BUILD
      </span>

      <div className="container contact-inner">
        <span className="eyebrow">( Contact / 05 )</span>

        <h2 className="contact-headline" id="contact-heading">
          <span className="reveal-mask">
            <span>Bring the problem.</span>
          </span>
          <span className="reveal-mask">
            <span>
              I'll bring the <em className="serif">system</em>.
            </span>
          </span>
        </h2>

        <p className="contact-sub">
          Open to internships, collaborations and ambitious AI, data or web
          projects.
        </p>

        <a href={`mailto:${socials.email}`} className="contact-email" ref={emailMagnet}>
          {socials.email}
        </a>

        <div className="contact-links">
          <a href={`tel:${socials.phone.replace(/\s/g, '')}`} className="contact-link">
            {socials.phone}
          </a>
          <a
            href={socials.github}
            className="contact-link"
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub
          </a>
          <a
            href={socials.leetcode}
            className="contact-link"
            target="_blank"
            rel="noreferrer noopener"
          >
            LeetCode
          </a>
        </div>
      </div>
    </section>
  );
}
