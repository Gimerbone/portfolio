import { motion } from "framer-motion";
import { MapPin, Mail, ArrowDown, Link2, GitFork } from "lucide-react";
import { personal } from "../domain/data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 2rem 80px",
        maxWidth: "760px",
        margin: "0 auto",
      }}
    >
      <motion.div {...fadeUp(0.1)} style={{ marginBottom: "2rem" }}>
        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          fontSize: "0.8rem",
          fontWeight: 500,
          color: "var(--accent)",
          background: "var(--accent-light)",
          padding: "0.3rem 0.85rem",
          borderRadius: "100px",
          letterSpacing: "0.02em",
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
          Available for opportunities
        </span>
      </motion.div>

      <motion.h1 {...fadeUp(0.2)} style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(2.8rem, 7vw, 5rem)",
        lineHeight: 1.1,
        letterSpacing: "-0.02em",
        color: "var(--text-primary)",
        marginBottom: "1.25rem",
      }}>
        {personal.name}
      </motion.h1>

      <motion.p {...fadeUp(0.3)} style={{
        fontSize: "1.15rem",
        color: "var(--text-secondary)",
        fontWeight: 300,
        marginBottom: "1.5rem",
        maxWidth: "560px",
        lineHeight: 1.7,
      }}>
        {personal.subtitle}
      </motion.p>

      <motion.div {...fadeUp(0.4)} style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1.25rem",
        marginBottom: "2.5rem",
        alignItems: "center",
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.875rem", color: "var(--text-tertiary)" }}>
          <MapPin size={14} /> {personal.location}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.875rem", color: "var(--text-tertiary)" }}>
          {personal.university} · GPA {personal.gpa}
        </span>
      </motion.div>

      <motion.div {...fadeUp(0.5)} style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
        <a
          href={`mailto:${personal.email}`}
          style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "var(--accent)", color: "#fff",
            padding: "0.75rem 1.5rem", borderRadius: "var(--radius-sm)",
            fontSize: "0.9rem", fontWeight: 500,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <Mail size={15} /> Get in touch
        </a>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {[
            { href: personal.linkedin, icon: <Link2 size={18} />, label: "LinkedIn" },
            { href: personal.github, icon: <GitFork size={18} />, label: "GitHub" },
          ].map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              style={{
                width: 42, height: 42,
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "1px solid var(--border)", borderRadius: "var(--radius-sm)",
                color: "var(--text-secondary)", background: "var(--surface)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
            >
              {icon}
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }}
        style={{ marginTop: "5rem", display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-tertiary)", fontSize: "0.8rem" }}
      >
        <motion.div animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown size={14} />
        </motion.div>
        Scroll to explore
      </motion.div>
    </section>
  );
}
