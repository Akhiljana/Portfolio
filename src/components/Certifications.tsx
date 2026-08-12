import React from 'react';
import './Certifications.css';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  topics: string[];
}

export const Certifications: React.FC = () => {
  const certifications: Certificate[] = [
    {
      title: 'IBM Artificial Intelligence Fundamentals',
      issuer: 'IBM',
      date: 'March 2026',
      topics: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision'],
    },
    {
      title: 'Google Digital Marketing & E-commerce Professional Certificate',
      issuer: 'Google (via Coursera)',
      date: 'June 2026',
      topics: ['SEO Basics', 'Social Media Marketing', 'Email Marketing', 'Content Creation', 'Web Analytics'],
    },
  ];

  return (
    <section id="certifications" className="section" role="region" aria-label="Professional Certifications Section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-subtitle">Credentials</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <article key={idx} className="card-glass cert-card">
              <div className="cert-header">
                <div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <span className="cert-issuer">{cert.issuer}</span>
                </div>
                <span className="cert-date">{cert.date}</span>
              </div>
              
              <div>
                <h4 className="cert-topics-title">Topics Covered</h4>
                <div className="cert-topics-tags" aria-label="Certificate topics list">
                  {cert.topics.map((t, tIdx) => (
                    <span key={tIdx} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Certifications;
