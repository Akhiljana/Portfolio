import React from 'react';
import './Education.css';

interface EducationItem {
  school: string;
  degree: string;
  date: string;
  scoreLabel: string;
  scoreValue: string;
}

export const Education: React.FC = () => {
  const educationItems: EducationItem[] = [
    {
      school: 'SRM Institute of Science and Technology, Trichy',
      degree: 'B.Tech, Computer Science and Engineering',
      date: '2023 – 2027',
      scoreLabel: 'CGPA',
      scoreValue: '7.4 / 10',
    },
    {
      school: 'Narayana Junior College, Nellore',
      degree: 'Class XII (MPC)',
      date: '2023',
      scoreLabel: 'Percentage',
      scoreValue: '80%',
    },
    {
      school: 'Sri Chaitanya Techno School, Nellore',
      degree: 'Class X',
      date: '2021',
      scoreLabel: 'Percentage',
      scoreValue: '98%',
    },
  ];

  return (
    <section id="education" className="section" role="region" aria-label="Education History Section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-subtitle">Qualifications</span>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="education-timeline">
          {educationItems.map((item, idx) => (
            <div key={idx} className="education-item">
              <div className="education-dot" aria-hidden="true" />
              
              <div className="card-glass education-card">
                <div className="education-header">
                  <div>
                    <h3 className="education-school">{item.school}</h3>
                    <span className="education-degree">{item.degree}</span>
                  </div>
                  <span className="education-date">{item.date}</span>
                </div>
                
                <p className="education-score">
                  {item.scoreLabel}: <strong>{item.scoreValue}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Education;
