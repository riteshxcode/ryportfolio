import { experiences } from '../Data';
import { useReveal } from '../hooks/useReveal';
import './Experience.css';

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" className="exp-section">
      <div className="section-wrap">
        <div className="reveal" ref={ref}>
          <p className="section-label">Work History</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-sub">Where I've worked and what I've built.</p>

          <div className="exp-timeline">
            {experiences.map((exp, i) => (
              <div key={i} className="exp-item">
                {/* Timeline dot */}
                <div className="exp-dot-wrap">
                  <div className="exp-dot" />
                  {i < experiences.length - 1 && <div className="exp-line" />}
                </div>

                {/* Card */}
                <div className="exp-card">
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">{exp.company} · {exp.location}</p>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>

                  <ul className="exp-points">
                    {exp.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
