import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education } from "../data";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" ref={ref} style={{ padding: "100px 32px", background: "rgba(0,0,0,0.25)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 72 }}>
          <p className="section-label">Academic</p>
          <h2 className="section-title">My Education</h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {education.map((edu, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.2 }}
              className="glass-card" style={{ padding: 32, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: i === 0 ? "rgba(99,102,241,0.12)" : "rgba(168,85,247,0.12)", border: `1px solid ${i === 0 ? "rgba(99,102,241,0.25)" : "rgba(168,85,247,0.25)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
                  🎓
                </div>
                <div>
                  <h3 style={{ color: "#f8fafc", fontSize: 17, fontWeight: 800, marginBottom: 5 }}>{edu.degree}</h3>
                  <p style={{ color: i === 0 ? "#818cf8" : "#c084fc", fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{edu.school}</p>
                  <span style={{ background: i === 0 ? "rgba(99,102,241,0.1)" : "rgba(168,85,247,0.1)", border: `1px solid ${i === 0 ? "rgba(99,102,241,0.2)" : "rgba(168,85,247,0.2)"}`, color: i === 0 ? "#a5b4fc" : "#d8b4fe", padding: "4px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}>
                    {edu.score}
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ color: "#475569", fontSize: 14, fontWeight: 600 }}>{edu.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
