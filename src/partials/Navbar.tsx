import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["About", "Experience", "Projects", "Skills", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (link: string) => {
    setActive(link);
    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(248,247,244,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
        Portfolio
      </span>
      <div style={{ display: "flex", gap: "0.25rem" }}>
        {links.map((link) => (
          <button
            key={link}
            onClick={() => handleClick(link)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.4rem 0.85rem",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.875rem",
              fontFamily: "var(--font-body)",
              fontWeight: active === link ? 500 : 400,
              color: active === link ? "var(--accent)" : "var(--text-secondary)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { if (active !== link) (e.target as HTMLElement).style.color = "var(--text-primary)"; }}
            onMouseLeave={(e) => { if (active !== link) (e.target as HTMLElement).style.color = "var(--text-secondary)"; }}
          >
            {link}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
