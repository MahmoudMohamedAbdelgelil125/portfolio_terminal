"use client";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

const lines = [
  { type: "prompt", text: "whoami" },
  { type: "name", text: portfolioData.name },
  { type: "title", text: portfolioData.title },
  { type: "spacer" },
  { type: "prompt", text: "cat bio.txt" },
  ...portfolioData.bio.map((l) => ({ type: "bio", text: l })),
  { type: "spacer" },
  { type: "prompt", text: "ls ./stack/" },
  { type: "stack", text: portfolioData.stack.slice(0, 6).join("  ") },
  { type: "stack", text: portfolioData.stack.slice(6).join("  ") },
  { type: "spacer" },
  { type: "prompt", text: "echo 'Welcome — scroll to explore'" },
  { type: "output", text: "Welcome — scroll to explore 👇" },
];

export default function Hero() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleCount(i);
      if (i >= lines.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{
      minHeight: "calc(100vh - 48px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "3rem 1.5rem",
      position: "relative",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at 30% 50%, rgba(0,255,136,0.03) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      <div style={{
        width: "100%",
        maxWidth: "860px",
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 0 80px rgba(0,255,136,0.04), 0 0 0 1px rgba(0,255,136,0.04)",
      }}>
        {/* Terminal bar */}
        <div style={{
          background: "var(--bg3)",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          borderBottom: "1px solid var(--border)",
        }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
          <span style={{ flex: 1, textAlign: "center", color: "var(--muted)", fontSize: "12px", letterSpacing: "0.05em" }}>
            {portfolioData.username}@portfolio: ~
          </span>
        </div>

        {/* Terminal body */}
        <div style={{ padding: "2rem", minHeight: "420px" }}>
          {lines.slice(0, visibleCount).map((line, i) => {
            if (line.type === "spacer") return <div key={i} style={{ height: "1rem" }} />;

            return (
              <div key={i} style={{
                marginBottom: "0.3rem",
                opacity: 0,
                animation: "fadeLineIn 0.2s ease forwards",
                animationDelay: "0s",
              }}>
                {line.type === "prompt" && (
                  <span>
                    <span style={{ color: "var(--green)" }}>mahmoud@portfolio:~$ </span>
                    <span style={{ color: "var(--text)" }}>{line.text}</span>
                  </span>
                )}
                {line.type === "name" && (
                  <span style={{ color: "var(--green)", fontSize: "22px", fontWeight: 700, letterSpacing: "0.04em" }}>
                    {line.text}
                  </span>
                )}
                {line.type === "title" && (
                  <span style={{ color: "var(--cyan)" }}>{line.text}</span>
                )}
                {line.type === "bio" && (
                  <span style={{ color: "var(--muted)" }}>{line.text}</span>
                )}
                {line.type === "stack" && (
                  <span style={{ color: "var(--accent)" }}>{line.text}</span>
                )}
                {line.type === "output" && (
                  <span style={{ color: "var(--text)" }}>{line.text}</span>
                )}
              </div>
            );
          })}

          {/* Blinking cursor */}
          {visibleCount >= lines.length && (
            <div style={{ marginTop: "0.3rem" }}>
              <span style={{ color: "var(--green)" }}>mahmoud@portfolio:~$ </span>
              <span style={{
                display: "inline-block",
                width: "9px",
                height: "1em",
                background: "var(--green)",
                verticalAlign: "text-bottom",
                animation: "blink 1s step-end infinite",
              }} />
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeLineIn {
          from { opacity: 0; transform: translateX(-4px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
