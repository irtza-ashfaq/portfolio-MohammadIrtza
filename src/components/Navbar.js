import React from 'react';

const styles = {
  nav: {
    position: 'fixed', top: 0, width: '100%', zIndex: 100,
    padding: '1rem 2.5rem', display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', background: 'rgba(6,9,18,0.5)',
    backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.08)'
  },
  logo: { fontFamily: "'Fira Code', monospace", fontSize: '1rem', color: '#38bdf8' },
  dim: { color: 'rgba(255,255,255,0.25)' },
  links: { display: 'flex', gap: '2rem', listStyle: 'none' },
  link: { textDecoration: 'none', color: '#94a3b8', fontSize: '0.82rem', fontWeight: 500 }
};

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <span style={styles.dim}>&lt;</span>irtza<span style={styles.dim}>/&gt;</span>
      </div>
      <ul style={styles.links}>
        {['skills', 'projects', 'experience', 'contact'].map(s => (
          <li key={s}>
            <a href={`#${s}`} style={styles.link}>{s}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
