import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "../domain/data";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em",
      textTransform: "uppercase", color: "var(--accent)", marginBottom: "0.75rem",
    }}>{children}</p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: "var(--font-display)",
      fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
      lineHeight: 1.15, letterSpacing: "-0.02em",
      color: "var(--text-primary)", marginBottom: "3.5rem",
    }}>{children}</h2>
  );
}

function ExperienceCard({ exp, index }: { exp: typeof experiences[0], index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "grid",
        gridTemplateColumns: "160px 1fr",
        gap: "2rem",
        paddingBottom: "2.5rem",
        marginBottom: "2.5rem",
        borderBottom: "1px solid var(--border-light)",
      }}
    >
      {/* Left: period */}
      <div>
        <p style={{ fontSize: "0.8rem", color: "var(--text-tertiary)", lineHeight: 1.5, paddingTop: "0.15rem" }}>
          {exp.period}
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--text-tertiary)", marginTop: "0.25rem" }}>
          {exp.type}
        </p>
      </div>

      {/* Right: content */}
      <div>
        <h3 style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-primary)", marginBottom: "0.2rem" }}>
          {exp.role}
        </h3>
        <p style={{ fontSize: "0.875rem", color: "var(--accent)", marginBottom: "0.75rem", fontWeight: 500 }}>
          {exp.company}
        </p>
        <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1rem" }}>
          {exp.desc}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {exp.tags.map((tag) => (
            <span key={tag} style={{
              fontSize: "0.75rem", fontWeight: 400,
              color: "var(--text-secondary)",
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              padding: "0.2rem 0.65rem",
              borderRadius: "100px",
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "100px 2rem", maxWidth: "760px", margin: "0 auto" }}>
      <SectionLabel>Experience</SectionLabel>
      <SectionTitle>Where I've worked</SectionTitle>
      {experiences.map((exp, i) => (
        <ExperienceCard key={exp.id} exp={exp} index={i} />
      ))}
    </section>
  );
}

export { SectionLabel, SectionTitle };
