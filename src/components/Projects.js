import React from 'react';

const projects = [
  {
    badge: 'Final Year Project', badgeColor: 'rgba(129,140,248,0.1)', badgeText: '#818cf8', badgeBorder: 'rgba(129,140,248,0.2)',
    icon: '🐬', title: 'Dolphin Splash',
    desc: 'A gamified Flutter crypto mining app where users earn coins through in-app games, with Firebase backend and planned blockchain integration.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Blockchain'],
    github: 'https://github.com/irtza-ashfaq'
  },
  {
    badge: 'Full Stack', badgeColor: 'rgba(56,189,248,0.1)', badgeText: '#38bdf8', badgeBorder: 'rgba(56,189,248,0.2)',
    icon: '📖', title: 'Story Publishing Platform',
    desc: 'A full stack MERN web application where users can write, publish, like and comment on stories with JWT authentication and trending algorithm.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/irtza-ashfaq'
  },
  {
    badge: 'Frontend', badgeColor: 'rgba(56,189,248,0.1)', badgeText: '#38bdf8', badgeBorder: 'rgba(56,189,248,0.2)',
    icon: '🎬', title: 'Movie Search Platform',
    desc: 'A responsive movie discovery app integrated with a third party API to fetch and display real time movie data with dynamic search and favorites.',
    tags: ['React.js', 'Tailwind CSS', 'REST API'],
    github: 'https://github.com/irtza-ashfaq/movie-search-platform'
  },
  {
    badge: 'QA & Testing', badgeColor: 'rgba(251,191,36,0.1)', badgeText: '#fbbf24', badgeBorder: 'rgba(251,191,36,0.2)',
    icon: '🧪', title: 'Automated Testing Suite',
    desc: 'Web form automation using Selenium WebDriver with structured test cases written in Java and executed using the TestNG framework.',
    tags: ['Selenium', 'TestNG', 'Java'],
    github: 'https://github.com/irtza-ashfaq'
  },
];

const s = {
  wrap: { maxWidth: '1100px', margin: '0 auto', padding: '6rem 2.5rem', position: 'relative', zIndex: 1 },
  eyebrow: { fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', color: '#38bdf8', marginBottom: '0.8rem' },
  title: { fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '3rem' },
  accent: { color: '#38bdf8' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.2rem' },
  card: { background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.8rem' },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' },
  badge: { fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 500 },
  h3: { fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.6rem' },
  p: { fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.7, marginBottom: '1.3rem' },
  tags: { display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' },
  tag: { fontSize: '0.72rem', padding: '0.22rem 0.65rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.08)', fontFamily: "'Fira Code', monospace" },
  link: { fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', color: '#38bdf8', textDecoration: 'none' }
};

export default function Projects() {
  return (
    <section id="projects">
      <div style={s.wrap}>
        <div style={s.eyebrow}>// things i've built</div>
        <div style={s.title}>Featured <span style={s.accent}>Projects</span></div>
        <div style={s.grid}>
          {projects.map(p => (
            <div key={p.title} style={s.card}>
              <div style={s.top}>
                <span style={{ ...s.badge, background: p.badgeColor, color: p.badgeText, border: `1px solid ${p.badgeBorder}` }}>{p.badge}</span>
                <span style={{ fontSize: '1.3rem' }}>{p.icon}</span>
              </div>
              <h3 style={s.h3}>{p.title}</h3>
              <p style={s.p}>{p.desc}</p>
              <div style={s.tags}>{p.tags.map(t => <span key={t} style={s.tag}>{t}</span>)}</div>
              <a href={p.github} target="_blank" rel="noreferrer" style={s.link}>github →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
