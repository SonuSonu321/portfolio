import { motion } from "framer-motion";
import { personal } from "../data";

const f = (d) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d } });

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden", paddingTop: 80,
      background: "radial-gradient(ellipse 80% 60% at 20% 20%, rgba(99,102,241,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(168,85,247,0.1) 0%, transparent 60%)",
    }}>
      {/* Grid pattern overlay */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

      <div className="hero-grid" style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 32px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 60, alignItems: "center", width: "100%" }}>
        <div>
          {/* Available badge */}
          <motion.div {...f(0.1)} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 30, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", display: "inline-block", boxShadow: "0 0 8px #10b981" }} />
            <span style={{ color: "#6ee7b7", fontSize: 12, fontWeight: 600 }}>Available for opportunities</span>
          </motion.div>

          <motion.h1 {...f(0.2)} style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 900, lineHeight: 1.05, marginBottom: 16, letterSpacing: "-1.5px" }}>
            Hi, I'm <br />
            <span className="grad-text">Sonu Sah</span>
          </motion.h1>

          <motion.div {...f(0.3)} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ height: 2, width: 32, background: "linear-gradient(90deg,#6366f1,#a855f7)", borderRadius: 2 }} />
            <span style={{ color: "#94a3b8", fontSize: 16, fontWeight: 500 }}>{personal.tagline}</span>
          </motion.div>

          <motion.p {...f(0.4)} style={{ color: "#64748b", fontSize: 16, lineHeight: 1.85, marginBottom: 40, maxWidth: 500 }}>
            {personal.bio}
          </motion.p>

          <motion.div {...f(0.5)} style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
            <a href="#projects" className="btn-primary">View Projects →</a>
            <a href="/resume.pdf" download className="btn-ghost">⬇ Resume</a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="btn-outline">GitHub</a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn-outline">LinkedIn</a>
          </motion.div>

          {/* Quick stats */}
          <motion.div {...f(0.6)} style={{ display: "flex", gap: 32 }}>
            {[["6+", "Projects"], ["1", "Internship"], ["20+", "APIs Built"]].map(([v, l]) => (
              <div key={l}>
                <div className="grad-text" style={{ fontSize: 24, fontWeight: 800 }}>{v}</div>
                <div style={{ color: "#475569", fontSize: 12, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Profile card */}
        <motion.div initial={{ opacity: 0, scale: 0.85, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.3 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          {/* Avatar */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -20, background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(20px)" }} />
            <div style={{ width: 300, height: 300, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#a855f7,#ec4899)", padding: 3, position: "relative" }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
                <img src="/profile.jpg" alt="Sonu Sah" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
              </div>
            </div>
          </div>

          {/* Badges row below photo */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { label: "⚛️ MERN Stack",   bg: "rgba(99,102,241,0.15)",  border: "rgba(99,102,241,0.3)",  color: "#a5b4fc" },
              { label: "☕ Spring Boot",  bg: "rgba(168,85,247,0.15)", border: "rgba(168,85,247,0.3)", color: "#d8b4fe" },
              { label: "🔐 JWT + RBAC",   bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.25)", color: "#6ee7b7" },
            ].map((b, i) => (
              <motion.div key={b.label}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }}
                style={{ background: b.bg, border: `1px solid ${b.border}`, backdropFilter: "blur(10px)", padding: "8px 16px", borderRadius: 12, fontSize: 13, fontWeight: 700, color: b.color, whiteSpace: "nowrap" }}>
                {b.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", color: "#334155", fontSize: 22, cursor: "pointer" }}
        onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>
        ↓
      </motion.div>
    </section>
  );
}
