import React from 'react';

const s = {
  wrap: { maxWidth: '1100px', margin: '0 auto', padding: '6rem 2.5rem', position: 'relative', zIndex: 1 },
  box: { background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '4rem 3rem', textAlign: 'center' },
  h2: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.8rem' },
  accent: { color: '#38bdf8' },
  p: { color: '#94a3b8', fontSize: '0.95rem', marginBottom: '2.5rem' },
  links: { display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' },
  link: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.7rem 1.4rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#e2e8f0', textDecoration: 'none', fontSize: '0.85rem' }
};

export default function Contact() {
  return (
    <section id="contact">
      <div style={s.wrap}>
        <div style={s.box}>
          <h2 style={s.h2}>Let's build something<br /><span style={s.accent}>together.</span></h2>
          <p style={s.p}>Open to full-stack opportunities in Lahore. Always happy to connect.</p>
          <div style={s.links}>
            <a href="mailto:irtzaashfaq@gmail.com" style={s.link}>📧 irtzaashfaq@gmail.com</a>
            <a href="https://linkedin.com/in/muhammadirtza-a5aa82305" style={s.link}>💼 LinkedIn</a>
            <a href="tel:+923010040521" style={s.link}>📞 +92 301 004 0521</a>
          </div>
        </div>
      </div>
    </section>
  );
}
