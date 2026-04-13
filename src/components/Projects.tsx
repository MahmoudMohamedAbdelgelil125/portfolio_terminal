"use client";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import Section from "./Section";

export default function Projects() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <Section id="projects" cmd="projects">
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {portfolioData.projects.map((project) => (
          <a
            key={project.name}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered(project.name)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: "var(--bg2)",
              border: `1px solid ${hovered === project.name ? "var(--green-dim)" : "var(--border)"}`,
              borderRadius: "4px",
              padding: "1.5rem",
              display: "block",
              transition: "border-color 0.2s, box-shadow 0.2s",
              boxShadow: hovered === project.name ? "0 0 24px rgba(0,255,136,0.06)" : "none",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: "0.6rem",
              flexWrap: "wrap",
              gap: "0.5rem",
            }}>
              <span style={{ color: "var(--green)", fontWeight: 700, fontSize: "15px" }}>
                <span style={{ color: "var(--muted)", fontWeight: 400, fontSize: "12px" }}>~/projects/</span>
                {project.name}
              </span>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{
                    background: "rgba(0,255,136,0.07)",
                    border: "1px solid rgba(0,255,136,0.15)",
                    color: "var(--green-dim)",
                    fontSize: "11px",
                    padding: "2px 8px",
                    borderRadius: "2px",
                    letterSpacing: "0.04em",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <p style={{ color: "var(--muted)", fontSize: "13px", lineHeight: "1.6" }}>
              {project.description}
            </p>
          </a>
        ))}
      </div>
    </Section>
  );
}
