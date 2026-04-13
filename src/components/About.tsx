import { portfolioData } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  const infoItems = [
    { label: "name", value: portfolioData.name },
    { label: "role", value: portfolioData.title },
    { label: "location", value: `${portfolioData.location} 🌍` },
    { label: "focus", value: "Scalable Systems & APIs" },
  ];

  return (
    <Section id="about" cmd="about">
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "1rem",
        marginBottom: "1rem",
      }}>
        {infoItems.map((item) => (
          <div key={item.label} style={{
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            padding: "1.25rem",
          }}>
            <div style={{ color: "var(--muted)", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem" }}>
              {item.label}
            </div>
            <div style={{ color: "var(--green)", fontSize: "14px" }}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Bio block */}
      <div style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        padding: "1.25rem",
      }}>
        <div style={{ color: "var(--muted)", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          bio
        </div>
        <p style={{ color: "var(--text)", fontSize: "13px", lineHeight: "1.9" }}>
          A backend-focused software engineer with a deep passion for building robust, efficient, and maintainable systems.
          I specialize in designing RESTful and event-driven architectures, working across the full data pipeline —
          from API design to database optimization to deployment. Driven by clean code principles, performance, and continuous learning.
        </p>
      </div>
    </Section>
  );
}
