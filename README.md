# mahmoud@portfolio:~

A terminal-style personal portfolio built with **Next.js 14** + **TypeScript**, inspired by [gallillio.vercel.app](https://gallillio.vercel.app).

## ✨ Features

- Terminal / hacker aesthetic — dark bg, green monospace text, scanlines
- Animated boot sequence with typewriter effect
- Sticky navbar with active section highlighting
- Fade-in sections on scroll
- Fully responsive (mobile-friendly)
- Sections: About · Skills · Projects · Experience · Achievements · Contact
- Zero external CSS libraries — pure inline styles + CSS variables

## 🗂 Customize Your Info

**All personal data lives in one file:**

```
src/data/portfolio.ts
```

Edit your name, bio, skills, projects, experience, achievements, and contact links there. Everything updates automatically across the entire site.

## 🚀 Deploy to Vercel (3 steps)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com](https://vercel.com) → Log in with GitHub
2. Click **"Add New Project"**
3. Select your repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### 3. Done! 🎉

Your site will be live at `https://your-project.vercel.app`

## 💻 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) — React framework
- TypeScript — type safety
- CSS variables — theming & dark mode ready
- Google Fonts — JetBrains Mono

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css       ← global styles & CSS variables
│   ├── layout.tsx        ← root layout + metadata
│   └── page.tsx          ← main page (assembles all sections)
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx          ← terminal boot animation
│   ├── Section.tsx       ← reusable section wrapper
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Achievements.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
└── data/
    └── portfolio.ts      ← ✏️ EDIT THIS FILE
```
