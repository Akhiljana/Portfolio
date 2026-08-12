import React from 'react';
import './Skills.css';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

export const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      skills: ['Java', 'Python'],
    },
    {
      title: 'Machine Learning & Vision',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 6v12M6 12h12" />
        </svg>
      ),
      skills: ['TensorFlow', 'Keras', 'CNN (Convolutional Networks)', 'OpenCV', 'Scikit-learn'],
    },
    {
      title: 'Data Systems & Tools',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      ),
      skills: ['Pandas', 'SQLite', 'OpenPyXL', 'OCR (Tesseract)', 'Streamlit'],
    },
    {
      title: 'Web Deployment & Hosting',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      ),
      skills: ['HTML', 'CSS', 'AI-Assisted Website Building', 'Vercel', 'Netlify'],
    },
    {
      title: 'Computer Science Core',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      ),
      skills: ['Object-Oriented Programming', 'Data Structures', 'Machine Learning Fundamentals'],
    },
    {
      title: 'Tools & Marketing Basics',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      skills: ['Git / GitHub', 'Digital Marketing', 'SEO Basics'],
    },
  ];

  return (
    <section id="skills" className="section" role="region" aria-label="Skills Grid Section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-subtitle">Technical Arsenal</span>
          <h2 className="section-title">Skills & Competencies</h2>
          <p className="skills-summary">
            A precise mapping of my programming language qualifications, machine learning knowledge, data libraries, and software engineering tools.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className="card-glass skill-category-card" role="group" aria-label={cat.title}>
              <div className="skill-category-header">
                <span className="skill-category-icon" aria-hidden="true">{cat.icon}</span>
                <h3 className="skill-category-title">{cat.title}</h3>
              </div>

              <div className="skills-badge-container" aria-label={`${cat.title} items list`}>
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
