import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../domain/data";
import { SectionLabel, SectionTitle } from "./Experience";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="skills" style={{ padding: "100px 2rem", maxWidth: "760px", margin: "0 auto" }}>
      <SectionLabel>Skills</SectionLabel>
      <SectionTitle>What I work with</SectionTitle>
      <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <p style={{
                fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.08em",
                textTransform: "uppercase", color: "var(--text-tertiary)",
                whiteSpace: "nowrap",
              }}>{group.category}</p>
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {group.items.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: gi * 0.08 + si * 0.04 }}
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-primary)",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    padding: "0.45rem 1rem",
                    borderRadius: "var(--radius-sm)",
                    fontWeight: 400,
                    transition: "all 0.2s",
                    cursor: "default",
                  }}
                  whileHover={{ borderColor: "var(--accent)", color: "var(--accent)", backgroundColor: "var(--accent-light)" }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
