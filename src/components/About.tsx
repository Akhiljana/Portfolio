import React from 'react';
import './About.css';

export const About: React.FC = () => {
  return (
    <section id="about" className="section" role="region" aria-label="About Me Section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-subtitle">Candidate Profile</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-layout">
          <div className="about-bio">
            <p className="about-bio-text">
              I am a Computer Science and Engineering undergraduate at SRM Institute of Science and Technology, Trichy. Passionate about software development, I have established a strong foundational base in Java and Python coding.
            </p>
            <p className="about-bio-text">
              My academic and personal journey focuses on applying artificial intelligence modules to create functional applications and building modern, responsive web experiences. I am actively seeking an entry-level Java Developer or Internship position to apply my training and contribute to active software engineering codebases.
            </p>
            
            <ul className="about-bullets">
              <li className="about-bullet-item">
                <span className="about-bullet-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="about-bullet-text">
                  Strong foundational programming skills in <strong>Java</strong> and <strong>Python</strong>
                </span>
              </li>
              <li className="about-bullet-item">
                <span className="about-bullet-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="about-bullet-text">
                  Hands-on experiences creating <strong>AI-powered applications</strong>
                </span>
              </li>
              <li className="about-bullet-item">
                <span className="about-bullet-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="about-bullet-text">
                  Hands-on background building, compiling, and deploying <strong>responsive websites</strong>
                </span>
              </li>
              <li className="about-bullet-item">
                <span className="about-bullet-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="about-bullet-text">
                  Completed professional **Web Development Internship** duties
                </span>
              </li>
            </ul>
          </div>

          <div className="card-glass about-academic-card">
            <div className="academic-logo" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
              </svg>
            </div>
            
            <h3 className="academic-degree">B.Tech, Computer Science and Engineering</h3>
            <span className="academic-school">SRM Institute of Science and Technology, Trichy</span>
            
            <div className="academic-meta">
              <span className="academic-label">Academic Term:</span>
              <span className="academic-value">2023 &ndash; 2027</span>
            </div>
            <div className="academic-meta">
              <span className="academic-label">Cumulative CGPA:</span>
              <span className="academic-value">7.4 / 10</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
