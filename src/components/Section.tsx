"use client";
import { useEffect, useRef, useState } from "react";

interface SectionProps {
  id: string;
  cmd: string;
  children: React.ReactNode;
}

export default function Section({ id, cmd, children }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      style={{
        maxWidth: "860px",
        margin: "0 auto",
        padding: "4rem 1.5rem",
        borderTop: "1px solid var(--border)",
      }}
    >
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
        <span style={{ color: "var(--green)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
          <span style={{ color: "var(--muted)", fontWeight: 400 }}>$ cat </span>
          {cmd}
          <span style={{ color: "var(--muted)", fontWeight: 400 }}>.md</span>
        </span>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      {/* Content with fade-in */}
      <div style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(14px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}>
        {children}
      </div>
    </section>
  );
}
