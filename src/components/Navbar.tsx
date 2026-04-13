"use client";
import { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "projects", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "achievements", href: "#achievements" },
  { label: "contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 80) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      height: "48px",
      background: "var(--bg)",
      borderBottom: "1px solid var(--border)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 1.5rem",
      zIndex: 100,
    }}>
      <div style={{ color: "var(--green)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.05em" }}>
        {portfolioData.username}
        <span style={{ color: "var(--muted)" }}>@portfolio</span>
        <span style={{ color: "var(--green)" }}>:~</span>
      </div>

      {/* Desktop nav */}
      <ul style={{ listStyle: "none", display: "flex", gap: 0 }} className="desktop-nav">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              style={{
                color: active === link.href.replace("#", "") ? "var(--green)" : "var(--muted)",
                fontSize: "12px",
                padding: "0 1rem",
                height: "48px",
                display: "flex",
                alignItems: "center",
                borderLeft: "1px solid var(--border)",
                transition: "color 0.2s, background 0.2s",
                letterSpacing: "0.05em",
                background: active === link.href.replace("#", "") ? "var(--bg2)" : "transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--green)";
                (e.currentTarget as HTMLAnchorElement).style.background = "var(--bg2)";
              }}
              onMouseLeave={(e) => {
                const id = link.href.replace("#", "");
                (e.currentTarget as HTMLAnchorElement).style.color = active === id ? "var(--green)" : "var(--muted)";
                (e.currentTarget as HTMLAnchorElement).style.background = active === id ? "var(--bg2)" : "transparent";
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "1px solid var(--border)",
          color: "var(--green)",
          padding: "4px 10px",
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: "16px",
          borderRadius: "2px",
        }}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: "48px", left: 0, right: 0,
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
          zIndex: 99,
        }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "14px 1.5rem",
                color: active === link.href.replace("#", "") ? "var(--green)" : "var(--muted)",
                borderBottom: "1px solid var(--border)",
                fontSize: "13px",
                letterSpacing: "0.05em",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .mobile-menu-btn { display: none; }
        @media (max-width: 700px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block; }
        }
      `}</style>
    </nav>
  );
}
