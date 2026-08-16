import React from 'react';

const styles = {
  hero: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    padding: '8rem 2.5rem 4rem', maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1
  },
  pre: { fontFamily: "'Fira Code', monospace", fontSize: '0.85rem', color: '#34d399', marginBottom: '1.2rem' },
  dot: {
    display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%',
    background: '#34d399', marginRight: '6px', animation: 'blink 2s infinite'
  },
  h1: { fontSize: 'clamp(3rem,7vw,5.5rem)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '0.5rem' },
  role: { background: 'linear-gradient(90deg,#38bdf8,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  sub: { fontSize: '1rem', color: '#94a3b8', maxWidth: '520px', margin: '1.5rem 0 2.5rem', lineHeight: 1.8 },
  hl: { color: '#38bdf8', fontWeight: 500 },
  cta: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  btnA: {
    padding: '0.8rem 2rem', background: '#38bdf8', color: '#060912', border: 'none',
    borderRadius: '10px', fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.9rem',
    fontWeight: 600, cursor: 'pointer', textDecoration: 'none'
  },
  btnB: {
    padding: '0.8rem 2rem', background: 'rgba(255,255,255,0.05)', color: '#e2e8f0',
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px',
    fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'none'
  },
  stats: {
    display: 'flex', marginTop: '3rem',
    background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden'
  },
  stat: { flex: 1, textAlign: 'center', padding: '1.2rem', borderRight: '1px solid rgba(255,255,255,0.08)' },
  num: { fontSize: '1.9rem', fontWeight: 700, color: '#38bdf8' },
  lbl: { fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em' }
};

const stats = [['4+', 'Projects'], ['1', 'Internship'], ['100+', 'Apps Sent'], ['4yr', 'Degree']];

export default function Hero() {
  return (
    <section style={styles.hero}>
      <div style={{ width: '100%' }}>
        <div style={styles.pre}><span style={styles.dot}></span>available for opportunities · Lahore, PK</div>
        <h1 style={styles.h1}>
          Mohammad Irtza<br />
          <span style={styles.role}>Software Engineer.</span>
        </h1>
        <p style={styles.sub}>
          Fresh CS graduate from <span style={styles.hl}>UCP Lahore</span> with real internship experience.
          I build responsive web apps with <span style={styles.hl}>React.js</span>, <span style={styles.hl}>Node.js</span> and
          modern tooling — clean code that actually works.
        </p>
        <div style={styles.cta}>
          <a href="mailto:irtzaashfaq@gmail.com" style={styles.btnA}>Get in touch</a>
          <a href="#projects" style={styles.btnB}>View my work →</a>
        </div>
        <div style={styles.stats}>
          {stats.map(([num, lbl]) => (
            <div key={lbl} style={styles.stat}>
              <div style={styles.num}>{num}</div>
              <div style={styles.lbl}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
