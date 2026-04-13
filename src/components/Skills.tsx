import { portfolioData } from "@/data/portfolio";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" cmd="skills">
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "1rem",
      }}>
        {portfolioData.skills.map((group) => (
          <div key={group.category} style={{
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            padding: "1.25rem",
          }}>
            <div style={{
              color: "var(--accent)",
              fontSize: "11px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.8rem",
            }}>
              {group.category}
            </div>
            {group.items.map((item) => (
              <div key={item} style={{
                color: "var(--text)",
                fontSize: "13px",
                padding: "2px 0",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}>
                <span style={{ color: "var(--green)", fontSize: "10px" }}>▸</span>
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
