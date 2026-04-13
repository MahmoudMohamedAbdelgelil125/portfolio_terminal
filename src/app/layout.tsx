import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "mahmoud@portfolio:~",
  description: "Mahmoud Mohamed — Backend Engineer. Building scalable systems & clean APIs.",
  keywords: ["Backend Engineer", "Python", "Django", "FastAPI", "API Development"],
  authors: [{ name: "Mahmoud Mohamed" }],
  openGraph: {
    title: "Mahmoud Mohamed — Backend Engineer",
    description: "Building scalable systems & clean APIs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
