import React, { useState, useEffect } from 'react';
import './Projects.css';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  extendedDescription: string;
  features: string[];
  tags: string[];
  challenges: string[];
  solutions: string[];
  githubUrl: string;
  icon: React.ReactNode;
  architectureDiagram: React.ReactNode;
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const closeModal = () => {
    setSelectedProject(null);
  };

  const projects: Project[] = [
    {
      id: 'smartcampus',
      title: 'Smart Campus – AI-Based Student Performance Analyzer',
      subtitle: 'Academic document digitizer, performance analyzer, and report writer',
      description: 'An end-to-end Python web application using Streamlit to automate OCR-based grade card digitization and generate personalized academic study plans.',
      extendedDescription: 'A Streamlit-powered desktop-and-web portal built to simplify academic administration and audit performance. It integrates optical character recognition (OCR) via Google Tesseract to extract raw text and marks directly from scanned report cards, updates an underlying SQLite database to retain records, parses tabular files using Pandas, and triggers LLM reasoning queries to generate personalized study guides and export reports using OpenPyXL.',
      features: [
        'Built an end-to-end web application using Python and Streamlit to automate analysis of student academic performance.',
        'Implemented OCR (Tesseract) to extract marks directly from scanned report cards, removing manual data entry.',
        'Designed a SQLite database to reliably store and manage structured student records.',
        'Used Pandas and an LLM to generate AI-based performance reports with personalized study suggestions.',
        'Exported formatted reports using OpenPyXL for easy sharing with students and faculty.',
      ],
      tags: ['Python', 'Streamlit', 'SQLite', 'Pandas', 'OpenPyXL', 'OCR (Tesseract)', 'LLMs'],
      challenges: [
        'Extracting layout-specific structural marks from blurred scanned image card files with varying orientations.',
        'Organizing inconsistent data states into schema-compliant database grids.',
      ],
      solutions: [
        'Utilized OpenCV filters to deskew image files and applied specialized Tesseract configs to extract column grades reliably.',
        'Wrote a Pandas schema validator to clean up extracted records before running SQLite updates.',
      ],
      githubUrl: 'YOUR_GITHUB_URL',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
          <line x1="12" y1="22" x2="12" y2="12" />
        </svg>
      ),
      architectureDiagram: (
        <svg width="600" height="200" viewBox="0 0 600 200" className="architecture-svg" aria-label="Smart Campus Architecture Diagram">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" className="arch-marker" />
            </marker>
          </defs>
          
          {/* Scanned Card */}
          <rect x="20" y="70" width="90" height="50" className="arch-box" />
          <text x="65" y="95" className="arch-text arch-text-title">Scanned Card</text>
          <text x="65" y="110" className="arch-text arch-text-sub">Image File</text>
          
          {/* Tesseract OCR */}
          <rect x="150" y="70" width="100" height="50" className="arch-box-accent" />
          <text x="200" y="95" className="arch-text arch-text-title">Tesseract OCR</text>
          <text x="200" y="110" className="arch-text arch-text-sub">Text Extraction</text>
          
          {/* SQLite DB */}
          <rect x="290" y="20" width="100" height="50" className="arch-box" />
          <text x="340" y="45" className="arch-text arch-text-title">SQLite DB</text>
          <text x="340" y="60" className="arch-text arch-text-sub">Student Records</text>

          {/* Pandas & LLM */}
          <rect x="290" y="125" width="100" height="50" className="arch-box" />
          <text x="340" y="148" className="arch-text arch-text-title">Pandas & LLM</text>
          <text x="340" y="161" className="arch-text arch-text-sub">AI Analytics</text>

          {/* Streamlit Portal */}
          <rect x="440" y="70" width="135" height="50" className="arch-box-accent" />
          <text x="507" y="92" className="arch-text arch-text-title">Streamlit UI</text>
          <text x="507" y="105" className="arch-text arch-text-sub">OpenPyXL Reports / AI Suggestions</text>

          {/* Connections */}
          <path d="M110,95 L140,95" className="arch-arrow" />
          <path d="M250,95 L280,45" className="arch-arrow" />
          <path d="M250,95 L280,145" className="arch-arrow" />
          <path d="M390,45 L430,85" className="arch-arrow" />
          <path d="M390,150 L430,105" className="arch-arrow" />
        </svg>
      ),
    },
    {
      id: 'skincancer',
      title: 'Skin Cancer Detection using Machine Learning',
      subtitle: 'Dermoscopic image classification using Convolutional Neural Networks (CNN)',
      description: 'A deep-learning binary classifier built with Python and TensorFlow/Keras to differentiate between benign and malignant skin lesion images.',
      extendedDescription: 'A machine learning system engineered to classify dermatological images. It uses OpenCV to perform image preprocessing operations such as cropping, resizing, and pixel value normalization. The model uses a custom Convolutional Neural Network (CNN) architecture with convolutional filters, pooling components, and fully-connected dense classifiers trained with Keras/TensorFlow, evaluated via confusion matrices, precision, and recall parameters.',
      features: [
        'Built a Convolutional Neural Network (CNN) model to classify skin lesion images as benign or malignant.',
        'Preprocessed and augmented dermoscopic image datasets using OpenCV to improve model generalization.',
        'Trained and evaluated the model with TensorFlow/Keras, tuning hyperparameters to improve classification accuracy.',
        'Assessed model performance using accuracy, precision, recall, and confusion matrix analysis.',
      ],
      tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV', 'Scikit-learn', 'NumPy'],
      challenges: [
        'Imbalanced distribution of image datasets leading to biased model classification predictions.',
        'High variance and model overfitting during initial training cycles.',
      ],
      solutions: [
        'Applied image data augmentation techniques (random rotation, scaling, shifting) inside TensorFlow pipelines to artificially balance classes.',
        'Integrated Dropout regularization layers and set up early stopping criteria to prevent overfitting.',
      ],
      githubUrl: 'YOUR_GITHUB_URL',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
        </svg>
      ),
      architectureDiagram: (
        <svg width="600" height="200" viewBox="0 0 600 200" className="architecture-svg" aria-label="CNN Architecture Diagram">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" className="arch-marker" />
            </marker>
          </defs>
          
          {/* Raw Image */}
          <rect x="20" y="70" width="80" height="50" className="arch-box" />
          <text x="60" y="95" className="arch-text arch-text-title">Raw Image</text>
          <text x="60" y="110" className="arch-text arch-text-sub">Dermoscopic</text>
          
          {/* OpenCV Preprocessing */}
          <rect x="130" y="70" width="100" height="50" className="arch-box" />
          <text x="180" y="95" className="arch-text arch-text-title">OpenCV Proc</text>
          <text x="180" y="110" className="arch-text arch-text-sub">Resizing & Norm</text>
          
          {/* Convolution Layer */}
          <rect x="260" y="70" width="90" height="50" className="arch-box-accent" />
          <text x="305" y="95" className="arch-text arch-text-title">Conv2D + Pool</text>
          <text x="305" y="110" className="arch-text arch-text-sub">Feature Maps</text>

          {/* Dense Classifier */}
          <rect x="380" y="70" width="90" height="50" className="arch-box-accent" />
          <text x="425" y="95" className="arch-text arch-text-title">Dense Layer</text>
          <text x="425" y="110" className="arch-text arch-text-sub">Flatten & Dropout</text>

          {/* Output Classification */}
          <rect x="500" y="70" width="80" height="50" className="arch-box" />
          <text x="540" y="92" className="arch-text arch-text-title">Output</text>
          <text x="540" y="105" className="arch-text arch-text-sub">Benign / Malign</text>

          {/* Connections */}
          <path d="M100,95 L120,95" className="arch-arrow" />
          <path d="M230,95 L250,95" className="arch-arrow" />
          <path d="M350,95 L370,95" className="arch-arrow" />
          <path d="M470,95 L490,95" className="arch-arrow" />
        </svg>
      ),
    },
  ];

  return (
    <section id="projects" className="section" role="region" aria-label="Projects Portfolio Section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-subtitle">Portfolio Showcase</span>
          <h2 className="section-title">Academic & Development Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="card-glass project-card"
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`View details for ${project.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setSelectedProject(project);
                }
              }}
            >
              <div className="project-card-header">
                <span className="project-card-icon" aria-hidden="true">
                  {project.icon}
                </span>
              </div>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>
              <div className="project-card-tags" aria-label="Technologies list">
                {project.tags.slice(0, 5).map((tag, tagIdx) => (
                  <span key={tagIdx} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Details Modal */}
        {selectedProject && (
          <div
            className="project-modal-overlay"
            onClick={closeModal}
            role="presentation"
          >
            <div
              className="project-modal"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <button
                className="modal-close-btn"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              <div className="modal-content">
                <h3 id="modal-title" className="modal-title">{selectedProject.title}</h3>
                <p className="modal-subtitle">{selectedProject.subtitle}</p>

                <div className="modal-layout">
                  <div>
                    <h4 className="modal-section-title">Overview</h4>
                    <p className="modal-desc-text">{selectedProject.extendedDescription}</p>
                  </div>

                  <div>
                    <h4 className="modal-section-title">Key Features</h4>
                    <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedProject.features.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="modal-section-title">System & Execution Flow</h4>
                    <div className="architecture-diagram-container">
                      {selectedProject.architectureDiagram}
                    </div>
                  </div>

                  <div className="modal-metadata">
                    <div className="metadata-item">
                      <h4 className="modal-section-title">Project Challenges</h4>
                      <ul>
                        {selectedProject.challenges.map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="metadata-item">
                      <h4 className="modal-section-title">Engineering Solutions</h4>
                      <ul>
                        {selectedProject.solutions.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="modal-actions">
                    <a
                      href={selectedProject.githubUrl}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                      GitHub Repo Link
                    </a>
                    <button className="btn btn-secondary" onClick={closeModal}>
                      Close Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
export default Projects;
