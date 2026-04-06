import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "../data";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} style={{ padding: "100px 32px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 72 }}>
          <p className="section-label">Career</p>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        {experience.map((exp, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card" style={{ padding: 36 }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                  💼
                </div>
                <div>
                  <h3 style={{ color: "#f8fafc", fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{exp.role}</h3>
                  <p style={{ color: "#6366f1", fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{exp.company}</p>
                  <p style={{ color: "#475569", fontSize: 13 }}>📍 {exp.location}</p>
                </div>
              </div>
              <div style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", color: "#a5b4fc", padding: "8px 18px", borderRadius: 30, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>
                {exp.period}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "rgba(255,255,255,0.05)", marginBottom: 24 }} />

            {/* Points */}
            <ul style={{ paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
              {exp.points.map((pt, j) => (
                <li key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ color: "#6366f1", fontSize: 16, marginTop: 1, flexShrink: 0 }}>▹</span>
                  <span style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.75 }}>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
