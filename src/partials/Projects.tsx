import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "../domain/data";
import { SectionLabel, SectionTitle } from "./Experience";

const statusColor: Record<string, string> = {
  "In Progress": "#f59e0b",
  "Live": "#10b981",
  "Completed": "#6366f1",
};

function ProjectCard({ proj, index }: { proj: typeof projects[0], index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-md)",
        padding: "1.75rem",
        transition: "box-shadow 0.2s, transform 0.2s",
        cursor: "default",
      }}
      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
        <h3 style={{ fontSize: "0.975rem", fontWeight: 500, color: "var(--text-primary)", lineHeight: 1.4, flex: 1, paddingRight: "1rem" }}>
          {proj.title}
        </h3>
        <span style={{
          fontSize: "0.7rem", fontWeight: 500,
          color: statusColor[proj.status] || "var(--text-tertiary)",
          background: `${statusColor[proj.status]}18`,
          padding: "0.2rem 0.6rem",
          borderRadius: "100px",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}>
          {proj.status}
        </span>
      </div>

      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1.25rem" }}>
        {proj.desc}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
        {proj.tags.map((tag) => (
          <span key={tag} style={{
            fontSize: "0.72rem",
            color: "var(--accent)",
            background: "var(--accent-light)",
            padding: "0.18rem 0.6rem",
            borderRadius: "100px",
          }}>{tag}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 2rem", background: "var(--surface-2)" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <SectionLabel>Projects</SectionLabel>
        <SectionTitle>What I'm building</SectionTitle>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}>
          {projects.map((proj, i) => (
            <ProjectCard key={proj.id} proj={proj} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
