import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { personal } from "../data";

const contactItems = [
  { icon: "✉️", label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: "📞", label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/sonu-sah-4ba092247", href: personal.linkedin },
  { icon: "🐙", label: "GitHub", value: "github.com/SonuSonu321", href: personal.github },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: 10, padding: "12px 16px", color: "#e2e8f0", fontSize: 14, outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s", fontFamily: "inherit",
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "100px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 72 }}>
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <p style={{ color: "#475569", marginTop: 12, fontSize: 15 }}>Have a project in mind or just want to say hi? My inbox is always open.</p>
        </motion.div>

        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 40, alignItems: "start" }}>
          {/* Contact info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {contactItems.map((c, i) => (
              <motion.a key={c.label} href={c.href} target="_blank" rel="noreferrer"
                whileHover={{ x: 4 }}
                style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "16px 20px", textDecoration: "none", transition: "border-color 0.2s, background 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)"; e.currentTarget.style.background = "rgba(99,102,241,0.05)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <p style={{ color: "#475569", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>{c.label}</p>
                  <p style={{ color: "#cbd5e1", fontSize: 14, fontWeight: 500, margin: "3px 0 0" }}>{c.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card" style={{ padding: 36, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {["name", "email"].map(field => (
                <div key={field}>
                  <label style={{ color: "#64748b", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 8, textTransform: "capitalize", letterSpacing: "0.05em" }}>{field}</label>
                  <input type={field === "email" ? "email" : "text"} required value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    placeholder={field === "name" ? "Your name" : "your@email.com"}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = "rgba(99,102,241,0.5)"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.09)"} />
                </div>
              ))}
            </div>
            <div>
              <label style={{ color: "#64748b", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 8, letterSpacing: "0.05em" }}>SUBJECT</label>
              <input type="text" required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                placeholder="Project inquiry..." style={inputStyle}
                onFocus={e => e.target.style.borderColor = "rgba(99,102,241,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.09)"} />
            </div>
            <div>
              <label style={{ color: "#64748b", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 8, letterSpacing: "0.05em" }}>MESSAGE</label>
              <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                style={{ ...inputStyle, resize: "none" }}
                onFocus={e => e.target.style.borderColor = "rgba(99,102,241,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.09)"} />
            </div>
            <button type="submit" className="btn-primary" style={{ padding: "14px", fontSize: 15, justifyContent: "center", background: sent ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
              {sent ? "✓ Message Sent!" : "Send Message →"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
