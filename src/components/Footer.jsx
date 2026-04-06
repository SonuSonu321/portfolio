import { personal } from "../data";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "40px 32px", background: "rgba(0,0,0,0.3)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
        <div>
          <span className="grad-text" style={{ fontWeight: 900, fontSize: 20 }}>{personal.name}</span>
          <p style={{ color: "#334155", fontSize: 13, marginTop: 4 }}>Full Stack Developer · MERN · Java Spring Boot</p>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[
            { label: "GitHub", href: personal.github },
            { label: "LinkedIn", href: personal.linkedin },
            { label: "Email", href: `mailto:${personal.email}` },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
              style={{ color: "#334155", textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#818cf8"}
              onMouseLeave={e => e.target.style.color = "#334155"}>
              {l.label}
            </a>
          ))}
        </div>
        <p style={{ color: "#1e293b", fontSize: 12 }}>Built with React + Framer Motion ❤️</p>
      </div>
    </footer>
  );
}
