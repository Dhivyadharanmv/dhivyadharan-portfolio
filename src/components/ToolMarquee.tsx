import { toolbox } from '../data/skills';
import { TOOL_ICONS } from '../data/toolIcons';
import './ToolMarquee.css';

export default function ToolMarquee() {
  const track = (
    <span className="tool-marquee-group" aria-hidden="true">
      {toolbox.map((tool, i) => {
        const Icon = TOOL_ICONS[tool];
        return (
          <span className="tool-marquee-item" key={i}>
            {Icon && <Icon className="tool-marquee-icon" />}
            {tool}
          </span>
        );
      })}
    </span>
  );

  return (
    <div className="tool-marquee-wrap">
      <div className="container">
        <span className="eyebrow tool-marquee-label">Everyday Toolbox</span>
      </div>
      <div className="tool-marquee" role="presentation">
        <span className="visually-hidden">Tools: {toolbox.join(', ')}</span>
        <div className="tool-marquee-track">
          {track}
          {track}
        </div>
      </div>
    </div>
  );
}
