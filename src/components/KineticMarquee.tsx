import './KineticMarquee.css';

const ROLES = ['AI Engineer', 'Data Scientist', 'Full-Stack Developer'];

export default function KineticMarquee() {
  const track = (
    <span className="kinetic-marquee-group" aria-hidden="true">
      {ROLES.map((role, i) => (
        <span className="kinetic-marquee-item" key={i}>
          {role}
          <span className="kinetic-marquee-dot">✳</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="kinetic-marquee" role="presentation">
      <span className="visually-hidden">
        Roles: AI Engineer, Data Scientist, Full-Stack Developer
      </span>
      <div className="kinetic-marquee-track">
        {track}
        {track}
      </div>
    </div>
  );
}
