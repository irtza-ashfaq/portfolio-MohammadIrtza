import React, { useEffect } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

// Background orbs style
const orbStyle = (width, height, bg, top, left, right, bottom) => ({
  position: "fixed",
  borderRadius: "50%",
  filter: "blur(80px)",
  pointerEvents: "none",
  zIndex: 0,
  width,
  height,
  background: bg,
  top,
  left,
  right,
  bottom,
});

const hr = {
  width: "100%",
  height: "1px",
  background:
    "linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent)",
};

const footer = {
  textAlign: "center",
  padding: "2rem",
  color: "#94a3b8",
  fontSize: "0.78rem",
  borderTop: "1px solid rgba(255,255,255,0.08)",
  position: "relative",
  zIndex: 1,
  fontFamily: "'Fira Code', monospace",
};

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Background orbs */}
      <div
        style={orbStyle(
          "600px",
          "600px",
          "radial-gradient(circle,rgba(59,130,246,0.25),transparent 70%)",
          "-15%",
          "-10%",
          undefined,
          undefined,
        )}
      />
      <div
        style={orbStyle(
          "500px",
          "500px",
          "radial-gradient(circle,rgba(129,140,248,0.2),transparent 70%)",
          "25%",
          undefined,
          "-10%",
          undefined,
        )}
      />
      <div
        style={orbStyle(
          "400px",
          "400px",
          "radial-gradient(circle,rgba(6,182,212,0.15),transparent 70%)",
          undefined,
          "15%",
          undefined,
          "5%",
        )}
      />
      <div
        style={orbStyle(
          "350px",
          "350px",
          "radial-gradient(circle,rgba(139,92,246,0.15),transparent 70%)",
          undefined,
          undefined,
          "10%",
          "-5%",
        )}
      />

      <Navbar />
      <Hero />
      <div style={hr} />
      <Skills />
      <div style={hr} />
      <Projects />
      <div style={hr} />
      <Experience />
      <div style={hr} />
      <Contact />
      <footer style={footer}>
        // designed & built by mohammad irtza · lahore 2026
      </footer>
    </>
  );
}
