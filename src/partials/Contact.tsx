import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Link2, GitFork, MapPin } from "lucide-react";
import { personal } from "../domain/data";
import { SectionLabel } from "./Experience";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="contact" style={{ padding: "100px 2rem 140px", background: "var(--surface-2)" }}>
      <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }} ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <SectionLabel>Contact</SectionLabel>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            lineHeight: 1.15, letterSpacing: "-0.02em",
            color: "var(--text-primary)", marginBottom: "1.25rem",
          }}>
            Let's work together
          </h2>
          <p style={{
            fontSize: "1rem", color: "var(--text-secondary)",
            lineHeight: 1.7, marginBottom: "2.5rem", fontWeight: 300,
          }}>
            I'm open to research collaborations, internships, freelance projects, and meaningful conversations about technology. Feel free to reach out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ display: "flex", flexDirection: "column", gap: "0.85rem", alignItems: "center" }}
        >
          <a
            href={`mailto:${personal.email}`}
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              background: "var(--accent)", color: "#fff",
              padding: "0.9rem 2rem", borderRadius: "var(--radius-sm)",
              fontSize: "0.95rem", fontWeight: 500, width: "100%", maxWidth: "320px",
              justifyContent: "center", transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <Mail size={16} /> {personal.email}
          </a>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            {[
              { href: personal.linkedin, icon: <Link2 size={18} />, label: "LinkedIn" },
              { href: personal.github, icon: <GitFork size={18} />, label: "GitHub" },
            ].map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  border: "1px solid var(--border)", background: "var(--surface)",
                  color: "var(--text-secondary)", padding: "0.7rem 1.25rem",
                  borderRadius: "var(--radius-sm)", fontSize: "0.875rem",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
              >
                {icon} {label}
              </a>
            ))}
          </div>

          <p style={{ fontSize: "0.8rem", color: "var(--text-tertiary)", marginTop: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
            <MapPin size={12} /> {personal.location}
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: "5rem", fontSize: "0.78rem", color: "var(--text-tertiary)" }}>
        Built with React & TypeScript · {new Date().getFullYear()}
      </div>
    </section>
  );
}
