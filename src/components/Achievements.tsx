import { portfolioData } from "@/data/portfolio";
import Section from "./Section";

export default function Achievements() {
  return (
    <Section id="achievements" cmd="achievements">
      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        {portfolioData.achievements.map((ach, i) => (
          <div key={i} style={{
            display: "flex",
            gap: "1rem",
            alignItems: "flex-start",
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            padding: "1rem 1.25rem",
          }}>
            <span style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px", fontSize: "12px" }}>▸</span>
            <span style={{ color: "var(--text)", fontSize: "13px", lineHeight: "1.6" }}>{ach}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
