import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        padding: '32px 0',
        background: 'var(--bg-secondary)',
        textAlign: 'center',
        marginTop: '60px',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)',
      }}
      role="contentinfo"
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-dimmed)' }}>
          &copy; {currentYear} JANA AKHIL. All rights reserved.
        </p>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-dimmed)', fontFamily: 'var(--font-mono)' }}>
          Built with React &bull; TypeScript &bull; Custom CSS
        </p>
      </div>
    </footer>
  );
};
export default Footer;
