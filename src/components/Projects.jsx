import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "../data";

const bannerColors = [
  "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))",
  "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(239,68,68,0.2))",
  "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.2))",
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} style={{ padding: "100px 32px", background: "rgba(0,0,0,0.25)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 72 }}>
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Featured Projects</h2>
          <p style={{ color: "#475569", marginTop: 12, fontSize: 15 }}>Real-world applications built with modern tech stacks and production-ready code.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: 24 }}>
          {projects.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.15 }}
              whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(99,102,241,0.12)" }}
              className="glass-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>

              {/* Banner */}
              <div style={{ height: 170, background: bannerColors[i], display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
                <span style={{ fontSize: 72, position: "relative", zIndex: 1 }}>{p.emoji}</span>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "linear-gradient(transparent, rgba(8,8,16,0.8))" }} />
              </div>

              <div style={{ padding: 28, flex: 1, display: "flex", flexDirection: "column" }}>
                <p style={{ color: "#6366f1", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>{p.type}</p>
                <h3 style={{ color: "#f8fafc", fontSize: 20, fontWeight: 800, marginBottom: 16, letterSpacing: "-0.3px" }}>{p.title}</h3>

                <ul style={{ paddingLeft: 18, marginBottom: 20, flex: 1 }}>
                  {p.points.map((pt, j) => (
                    <li key={j} style={{ color: "#64748b", fontSize: 13, lineHeight: 1.75, marginBottom: 8 }}>{pt}</li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {p.tech.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                {/* Buttons */}
                <div style={{ display: "flex", gap: 10 }}>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost" style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 13 }}>
                    🐙 GitHub
                  </a>
                  {p.live && p.live !== "#" ? (
                    <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 13 }}>
                      🚀 Live Demo
                    </a>
                  ) : (
                    <span style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 13, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 10, color: "#334155", textAlign: "center", fontWeight: 600 }}>
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
