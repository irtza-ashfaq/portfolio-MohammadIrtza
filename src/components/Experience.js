import React from 'react';

const s = {
  wrap: { maxWidth: '1100px', margin: '0 auto', padding: '6rem 2.5rem', position: 'relative', zIndex: 1 },
  eyebrow: { fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', color: '#38bdf8', marginBottom: '0.8rem' },
  title: { fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '3rem' },
  accent: { color: '#38bdf8' },
  item: { display: 'grid', gridTemplateColumns: '180px 1fr', gap: '2rem', padding: '2rem 0', borderBottom: '1px solid rgba(255,255,255,0.08)' },
  date: { fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', color: '#38bdf8', marginBottom: '0.4rem' },
  company: { fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5 },
  h3: { fontSize: '1rem', fontWeight: 600, marginBottom: '0.8rem' },
  ul: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  li: { fontSize: '0.85rem', color: '#94a3b8', paddingLeft: '1.2rem', position: 'relative', lineHeight: 1.6 },
};

export default function Experience() {
  return (
    <section id="experience">
      <div style={s.wrap}>
        <div style={s.eyebrow}>// where i've been</div>
        <div style={s.title}>Experience & <span style={s.accent}>Education</span></div>

        <div style={s.item}>
          <div>
            <div style={s.date}>Jul — Oct 2025</div>
            <div style={s.company}>Tech Domain<br />Johar Town, Lahore</div>
          </div>
          <div>
            <h3 style={s.h3}>Frontend Developer Intern</h3>
            <ul style={s.ul}>
              {[
                'Built responsive, reusable UI components using React.js',
                'Integrated REST APIs to display live dynamic data',
                'Identified and resolved UI bugs improving overall user experience',
                'Collaborated with team using Git and GitHub daily',
                'Used Tailwind CSS and Material UI for modern layouts'
              ].map(li => <li key={li} style={s.li}>▹ {li}</li>)}
            </ul>
          </div>
        </div>

        <div style={{ ...s.item, borderBottom: 'none' }}>
          <div>
            <div style={s.date}>2022 — 2026</div>
            <div style={s.company}>University of<br />Central Punjab</div>
          </div>
          <div>
            <h3 style={s.h3}>BS Software Engineering</h3>
            <ul style={s.ul}>
              {[
                'Studied DSA, OOP, Software Testing and Applied ML',
                'Built a full-cycle mobile app as Final Year Project',
                'Completed GitHub, web dev and automation testing courses'
              ].map(li => <li key={li} style={s.li}>▹ {li}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
