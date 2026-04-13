"use client";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import Section from "./Section";

const contacts = [
  {
    icon: "✉",
    label: "email",
    value: portfolioData.email,
    href: `mailto:${portfolioData.email}`,
  },
  {
    icon: "⌥",
    label: "github",
    value: "MahmoudMohamedAbdelgelil125",
    href: portfolioData.github,
  },
  {
    icon: "◈",
    label: "linkedin",
    value: "mahmoud-abdelgelil",
    href: portfolioData.linkedin,
  },
  {
    icon: "◉",
    label: "location",
    value: portfolioData.location,
    href: "#",
  },
];

export default function Contact() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <Section id="contact" cmd="contact">
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "1rem",
        marginBottom: "2rem",
      }}>
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered(c.label)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: "var(--bg2)",
              border: `1px solid ${hovered === c.label ? "var(--green-dim)" : "var(--border)"}`,
              borderRadius: "4px",
              padding: "1.25rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              transition: "border-color 0.2s, box-shadow 0.2s",
              boxShadow: hovered === c.label ? "0 0 16px rgba(0,255,136,0.05)" : "none",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <span style={{ color: "var(--green)", fontSize: "18px", width: "24px", textAlign: "center" }}>
              {c.icon}
            </span>
            <div>
              <span style={{ color: "var(--muted)", fontSize: "11px", letterSpacing: "0.08em", display: "block", textTransform: "uppercase" }}>
                {c.label}
              </span>
              <span style={{ color: "var(--text)", fontSize: "13px" }}>{c.value}</span>
            </div>
          </a>
        ))}
      </div>

      {/* Terminal prompt for message */}
      <div style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        padding: "1.5rem",
      }}>
        <div style={{ color: "var(--muted)", fontSize: "12px", marginBottom: "0.8rem" }}>
          <span style={{ color: "var(--green)" }}>mahmoud@portfolio:~$ </span>
          echo &quot;Open to new opportunities!&quot;
        </div>
        <p style={{ color: "var(--text)", fontSize: "13px", lineHeight: "1.8" }}>
          I&apos;m currently open to new backend engineering opportunities. Whether you have a project,
          a job offer, or just want to chat about tech — feel free to reach out!
        </p>
        <a
          href={`mailto:${portfolioData.email}`}
          style={{
            display: "inline-block",
            marginTop: "1rem",
            background: "rgba(0,255,136,0.08)",
            border: "1px solid rgba(0,255,136,0.2)",
            color: "var(--green)",
            padding: "8px 20px",
            borderRadius: "3px",
            fontSize: "13px",
            letterSpacing: "0.05em",
            transition: "background 0.2s",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,255,136,0.15)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,255,136,0.08)")}
        >
          ./send_message.sh ↗
        </a>
      </div>
    </Section>
  );
}
