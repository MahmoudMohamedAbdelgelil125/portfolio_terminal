import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{
      textAlign: "center",
      padding: "2rem 1.5rem",
      color: "var(--muted)",
      fontSize: "12px",
      borderTop: "1px solid var(--border)",
      letterSpacing: "0.04em",
    }}>
      <span style={{ color: "var(--green)" }}>{portfolioData.username}@portfolio</span>
      :~ — Built with Next.js &amp; deployed on Vercel · {year}
    </footer>
  );
}
