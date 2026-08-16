import React from 'react';

const skills = [
  { icon: '⚛️', title: 'Frontend', color: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.2)', tags: ['JavaScript', 'React.js', 'Redux', 'RTKQ', 'Tailwind CSS', 'Material UI', 'Bootstrap', 'HTML & CSS'] },
  { icon: '🔧', title: 'Backend', color: 'rgba(129,140,248,0.1)', border: 'rgba(129,140,248,0.2)', tags: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'JWT', 'C++', 'Java'] },
  { icon: '🛠️', title: 'Tools & Other', color: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.2)', tags: ['Git & GitHub', 'Selenium', 'TestNG', 'Flutter', 'Firebase', 'Postman'] },
];

const s = {
  wrap: { maxWidth: '1100px', margin: '0 auto', padding: '6rem 2.5rem', position: 'relative', zIndex: 1 },
  eyebrow: { fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', color: '#38bdf8', marginBottom: '0.8rem' },
  title: { fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '3rem' },
  accent: { color: '#38bdf8' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' },
  card: { background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '1.5rem' },
  head: { display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' },
  icon: { width: '38px', height: '38px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' },
  h3: { fontSize: '0.95rem', fontWeight: 600 },
  tags: { display: 'flex', flexWrap: 'wrap', gap: '0.4rem' },
  tag: { fontSize: '0.72rem', padding: '0.22rem 0.65rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.08)', fontFamily: "'Fira Code', monospace" }
};

export default function Skills() {
  return (
    <section id="skills">
      <div style={s.wrap}>
        <div style={s.eyebrow}>// skills & technologies</div>
        <div style={s.title}>What I <span style={s.accent}>work with</span></div>
        <div style={s.grid}>
          {skills.map(skill => (
            <div key={skill.title} style={s.card}>
              <div style={s.head}>
                <div style={{ ...s.icon, background: skill.color, border: `1px solid ${skill.border}` }}>{skill.icon}</div>
                <h3 style={s.h3}>{skill.title}</h3>
              </div>
              <div style={s.tags}>
                {skill.tags.map(tag => <span key={tag} style={s.tag}>{tag}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
