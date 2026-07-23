import { education } from '../Data';
import { useReveal } from '../hooks/useReveal';
import './Education.css';

export default function Education() {
  const ref = useReveal();

  return (
    <section id="education" className="edu-section">
      <div className="section-wrap">
        <div className="reveal" ref={ref}>
          <p className="section-label">Academic Background</p>
          <h2 className="section-title">Education</h2>
          <p className="section-sub">The foundations that shaped how I think and build.</p>

          <div className="edu-list">
            {education.map((edu, i) => (
              <div key={i} className="edu-card">
                <div className="edu-index">0{i + 1}</div>

                <div className="edu-body">
                  <div className="edu-header">
                    <div>
                      <h3 className="edu-degree">{edu.degree}</h3>
                      <p className="edu-school">{edu.school}</p>
                    </div>
                    <div className="edu-meta">
                      <span className="edu-period">{edu.period}</span>
                      <span className="edu-grade">{edu.grade}</span>
                    </div>
                  </div>

                  <ul className="edu-points">
                    {edu.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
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
