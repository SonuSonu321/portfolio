import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { icon: "💻", title: "Frontend Craft", desc: "Building responsive UIs with React.js, clean component architecture, and great UX." },
  { icon: "⚙️", title: "Backend Power", desc: "Scalable REST APIs with Spring Boot, Node.js, Express, and secure JWT + RBAC auth." },
  { icon: "🗄️", title: "Database Design", desc: "ACID-compliant schemas, query optimization, and indexing in MySQL & MongoDB." },
];

const stats = [
  { value: "3+", label: "Projects Built" },
  { value: "1", label: "Internship" },
  { value: "10+", label: "APIs Developed" },
  { value: "5+", label: "Tech Stacks" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} style={{ padding: "100px 32px", background: "rgba(0,0,0,0.25)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 72 }}>
          <p className="section-label">Who I Am</p>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start", marginBottom: 60 }}>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <p style={{ color: "#94a3b8", fontSize: 16, lineHeight: 1.9, marginBottom: 20 }}>
              I'm a passionate <span style={{ color: "#a5b4fc", fontWeight: 600 }}>Full Stack Developer</span> with professional internship experience at <span style={{ color: "#a5b4fc", fontWeight: 600 }}>KodNest, Bengaluru</span>. I specialize in building end-to-end applications using the <span style={{ color: "#a5b4fc", fontWeight: 600 }}>MERN stack</span> and <span style={{ color: "#d8b4fe", fontWeight: 600 }}>Java Spring Boot</span>.
            </p>
            <p style={{ color: "#94a3b8", fontSize: 16, lineHeight: 1.9, marginBottom: 20 }}>
              Expert in architecting secure, scalable systems using <span style={{ color: "#a5b4fc", fontWeight: 600 }}>RBAC</span>, <span style={{ color: "#a5b4fc", fontWeight: 600 }}>JWT authentication</span>, and <span style={{ color: "#a5b4fc", fontWeight: 600 }}>RESTful APIs</span>. Strong foundation in Data Structures, OOP, and ACID-compliant database design.
            </p>
            <p style={{ color: "#94a3b8", fontSize: 16, lineHeight: 1.9 }}>
              Focused on delivering clean, performance-oriented code that solves real-world problems with elegant solutions.
            </p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: 28, marginTop: 36, flexWrap: "wrap" }}>
              {stats.map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div className="grad-text" style={{ fontSize: 28, fontWeight: 900 }}>{s.value}</div>
                  <div style={{ color: "#475569", fontSize: 12, marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 }} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {highlights.map((h, i) => (
              <motion.div key={h.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glass-card" style={{ padding: 24, display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                  {h.icon}
                </div>
                <div>
                  <h4 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{h.title}</h4>
                  <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
