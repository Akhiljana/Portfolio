import React from 'react';
import './Experience.css';

interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  points: string[];
  skills: string[];
  certificateCin?: string;
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      role: 'Web Development Intern',
      company: 'Prodigy InfoTech',
      date: 'August 2024 (1 Month)',
      points: [
        'Completed a 1-month Web Development internship with outstanding remarks.',
        'Worked on real web development tasks, creating and optimizing website components.',
      ],
      skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
      certificateCin: 'PIT/AUG24/07377',
    },
  ];

  return (
    <section id="experience" className="section" role="region" aria-label="Professional Experience Section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-subtitle">Practical Training</span>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              
              <article className="card-glass timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <span className="timeline-company">{exp.company}</span>
                  </div>
                  <time className="timeline-date">{exp.date}</time>
                </div>

                <div className="timeline-description">
                  <ul>
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                  {exp.certificateCin && (
                    <p style={{ marginTop: '12px', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>
                      Certificate CIN: {exp.certificateCin}
                    </p>
                  )}
                </div>

                <div className="timeline-tech" aria-label="Technologies used">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Experience;
