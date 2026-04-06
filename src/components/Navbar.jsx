import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { personal } from "../data";

const links = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: "fixed", top: 0, width: "100%", zIndex: 100,
        background: scrolled ? "rgba(8,8,16,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="grad-text" style={{ fontWeight: 900, fontSize: 22, letterSpacing: "-0.5px" }}>
          {personal.name}
        </span>
        <ul className="hide-mobile" style={{ display: "flex", gap: 36, listStyle: "none" }}>
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
                style={{ color: "#64748b", textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#e2e8f0"}
                onMouseLeave={e => e.target.style.color = "#64748b"}>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${personal.email}`} className="btn-primary hide-mobile" style={{ padding: "8px 20px", fontSize: 13 }}>
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
}
