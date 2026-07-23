import { personal, skills } from '../Data';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export default function About() {
  const ref = useReveal();
  const initials = personal.name.split(' ').map(w => w[0]).join('').slice(0, 2);

  return (
    <section id="about" className="about-section">
      <div className="section-wrap">
        <div className="about-grid reveal" ref={ref}>
          {/* Left — avatar + quick facts */}
          <div className="about-left">
            <div className="about-avatar-wrap">
              {personal.avatar
                ? <img src={personal.avatar} alt={personal.name} className="about-avatar-img" />
                : <div className="about-avatar-initials">{initials}</div>
              }
              <div className="about-avatar-ring" />
            </div>

            <div className="about-facts">
              <div className="about-fact">
                <span className="fact-num">2+</span>
                <span className="fact-label">Years Experience</span>
              </div>
              <div className="about-fact">
                <span className="fact-num">20+</span>
                <span className="fact-label">Projects Shipped</span>
              </div>
              <div className="about-fact">
                <span className="fact-num">10+</span>
                <span className="fact-label">Happy Clients</span>
              </div>
            </div>
          </div>

          {/* Right — bio + skills */}
          <div className="about-right">
            <p className="section-label">About me</p>
            <h2 className="section-title">The person behind the screen</h2>
            <p className="about-bio">{personal.bio}</p>

            <div className="about-detail-row">
              <div className="about-detail">
                <span className="detail-key">Location</span>
                <span className="detail-val">{personal.location}</span>
              </div>
              <div className="about-detail">
                <span className="detail-key">Email</span>
                <a href={`mailto:${personal.email}`} className="detail-val detail-link">{personal.email}</a>
              </div>
              <div className="about-detail">
                <span className="detail-key">Status</span>
                <span className="detail-val" style={{ color: '#22c55e' }}>
                  {personal.available ? '✦ Available for work' : 'Not available'}
                </span>
              </div>
            </div>

            <div className="skills-section">
              <p className="skills-heading">Skills & Technologies</p>
              <div className="skills-grid">
                {skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
