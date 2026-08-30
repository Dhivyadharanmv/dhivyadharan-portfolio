import { socials } from '../data/skills';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-name">Dhivyadharan M V</p>
        <p className="footer-meta">Erode, Tamil Nadu, India · © {year}</p>
        <div className="footer-links">
          <a href={socials.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={socials.leetcode} target="_blank" rel="noreferrer noopener">
            LeetCode
          </a>
          <a href={`mailto:${socials.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
