import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaJava, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaBootstrap } from "react-icons/fa";
import {
  SiJavascript, SiTypescript, SiPython, SiDart, SiSpringboot,
  SiTailwindcss, SiExpress, SiNextdotjs, SiMysql, SiMongodb,
  SiPostman, SiVercel, SiIntellijidea, SiSwagger, SiSpringsecurity,
  SiAndroidstudio, SiRender
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const categories = [
  {
    title: "Languages",
    items: [
      { name: "Python",          icon: <SiPython />,         color: "#3776AB" },
      { name: "Java",            icon: <FaJava />,           color: "#f89820" },
      { name: "JavaScript",      icon: <SiJavascript />,     color: "#F7DF1E" },
      { name: "TypeScript",      icon: <SiTypescript />,     color: "#3178C6" },
      { name: "HTML",            icon: <FaHtml5 />,          color: "#E34F26" },
      { name: "CSS",             icon: <FaCss3Alt />,        color: "#1572B6" },
      { name: "Dart",            icon: <SiDart />,           color: "#00B4AB" },
      { name: "Node.JS",         icon: <FaNodeJs />,         color: "#339933" },
      { name: "Spring Security", icon: <SiSpringsecurity />, color: "#6DB33F" },
    ],
  },
  {
    title: "Frameworks / Libraries",
    items: [
      { name: "Spring Boot",  icon: <SiSpringboot />,  color: "#6DB33F" },
      { name: "React.JS",     icon: <FaReact />,       color: "#61DAFB" },
      { name: "React Native", icon: <FaReact />,       color: "#61DAFB" },
      { name: "Next.js",      icon: <SiNextdotjs />,   color: "#ffffff" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
      { name: "Bootstrap",    icon: <FaBootstrap />,   color: "#7952B3" },
      { name: "Express.JS",   icon: <SiExpress />,     color: "#ffffff" },
      { name: "Hibernate",    icon: <SiSpringsecurity />, color: "#BCAE79" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MySQL",   icon: <SiMysql />,   color: "#4479A1" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git / GitHub",   icon: <FaGitAlt />,        color: "#F05032" },
      { name: "Android Studio", icon: <SiAndroidstudio />, color: "#3DDC84" },
      { name: "IntelliJ Idea",  icon: <SiIntellijidea />,  color: "#FE315D" },
      { name: "Vercel",         icon: <SiVercel />,        color: "#ffffff" },
      { name: "Render",         icon: <SiRender />,        color: "#46E3B7" },
      { name: "VS Code",        icon: <VscVscode />,       color: "#007ACC" },
      { name: "Swagger",        icon: <SiSwagger />,       color: "#85EA2D" },
      { name: "Postman",        icon: <SiPostman />,       color: "#FF6C37" },
      { name: "Docker",         icon: <FaDocker />,        color: "#2496ED" },
    ],
  },
];

function SkillCard({ item, delay, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.06, y: -3 }}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 12,
        padding: "18px 10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        cursor: "default",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
        e.currentTarget.style.background = "rgba(255,255,255,0.07)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      }}
    >
      <span style={{ fontSize: 32, color: item.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {item.icon}
      </span>
      <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500, textAlign: "center", lineHeight: 1.3 }}>
        {item.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} style={{ padding: "100px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 72 }}
        >
          <p className="section-label">What I Know</p>
          <h2 className="section-title">Tech Stack</h2>
          <p style={{ color: "#475569", marginTop: 12, fontSize: 15 }}>
            Technologies I work with to build full-stack applications
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 16,
                padding: 24,
              }}
            >
              <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 700, marginBottom: 20 }}>
                {cat.title}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {cat.items.map((item, ii) => (
                  <SkillCard key={item.name} item={item} delay={ci * 0.1 + ii * 0.05} inView={inView} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
