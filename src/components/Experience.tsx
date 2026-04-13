import { portfolioData } from "@/data/portfolio";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" cmd="experience">
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {portfolioData.experience.map((exp, i) => (
          <div key={i} style={{
            borderLeft: "2px solid var(--border)",
            paddingLeft: "1.5rem",
            position: "relative",
          }}>
            {/* Timeline dot */}
            <div style={{
              position: "absolute",
              left: "-5px",
              top: "6px",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--green)",
              boxShadow: "0 0 8px var(--green)",
            }} />
            <div style={{ color: "var(--green)", fontWeight: 700, fontSize: "15px", marginBottom: "2px" }}>
              {exp.title}
            </div>
            <div style={{ color: "var(--cyan)", fontSize: "13px", marginBottom: "4px" }}>
              {exp.company}
              <span style={{ color: "var(--muted)", marginLeft: "8px" }}>· {exp.type}</span>
            </div>
            <div style={{ color: "var(--muted)", fontSize: "12px", marginBottom: "0.6rem", fontFamily: "monospace" }}>
              {exp.period}
            </div>
            <p style={{ color: "var(--text)", fontSize: "13px", lineHeight: "1.7" }}>
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
