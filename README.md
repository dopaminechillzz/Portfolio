# 🌌 Interactive 3D Cinematic Portfolio | Priyansh Pal

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Three.js-0.185-blue?style=for-the-badge&logo=three.js" alt="Three.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-3.15-green?style=for-the-badge&logo=greensock" alt="GSAP" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel" alt="Vercel Deployed" />
</p>

An immersive, cinematic portfolio experience built with **Next.js 16**, **React 19**, **Three.js**, **GSAP**, and **Framer Motion**. This site serves as a frontend presentation layer and case-study museum highlighting my work in **Data Science, Machine Learning, and Generative AI**.

---

## 🎨 Visual Preview

<p align="center">
  <img src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80" width="800" alt="Portfolio Showcase Splash" />
  <br />
  <em>Cinematic navigation & real-time WebGL interactions</em>
</p>

---

## ✨ Immersive Features

### 🌌 3D Skills Constellation
- Powered by `@react-three/fiber` and `@react-three/drei`.
- Features an orbiting, interactive 3D universe where skills represent stars. Hovering on stars halts orbits and pops up details. Includes responsive sizing based on screen viewport.

### 🎬 GSAP Cinematic Horizontal Scroll
- Replaces standard vertical scrolling with a theatrical horizontal timeline.
- Custom scrolling effects built on custom GSAP `ScrollTrigger` bindings.
- Responsive sizing and smooth interpolation transitions handled seamlessly by Framer Motion.

### 🖱️ Custom State-Aware Cursor
- A fluid cursor system that tracks the pointer and triggers magnetic morphing effects when hovering on links or buttons.

### 🔊 Deep Micro-Interactions & Audio
- Low-frequency clicks and atmospheric tone engines triggered on actions to draw in the viewer.

---

## 🛠️ Tech Stack & Architecture

- **Application Framework**: Next.js 16 (App Router) & React 19
- **WebGL Rendering Core**: Three.js, React Three Fiber, React Three Drei
- **Performance Scroll**: Lenis (Smooth Scroll Provider)
- **Physics & Motion Engine**: GSAP (GreenSock) & Framer Motion
- **Design System**: Tailwind CSS v4 with glassmorphism variables
- **Icon Packages**: React Icons & Lucide React

---

## 📁 Repository Map

```text
├── src/
│   ├── app/                  # Router structures, layouts, page points
│   │   ├── layout.tsx        # Shell wrapping providers, cursors, and global styles
│   │   └── page.tsx          # Master home page container
│   ├── components/
│   │   ├── layout/           # Elements like GlassNavbar & interactive footers
│   │   ├── sections/         # Visual elements: Hero, Projects, Hobbies, Skills, Blog
│   │   └── ui/               # WebGL star field canvas, cursor systems, dialog options
│   ├── providers/            # Lenis Context & Smooth scroll hooks
│   └── lib/                  # Interactive audio engines & utilities
└── public/                   # Media assets, sound bites, and local images
```

---

## 💼 Featured Case Studies

Here are the primary case studies built into this portfolio:

| Class | Project Title | Stack / Tools | Repository Link |
| :--- | :--- | :--- | :--- |
| **Generative AI** | **AI Video Assistant** | LangChain, Vector DB, YT-DLP, Streamlit | [View Repo](https://github.com/dopaminechillzz/AI-Video-Assistant-RAG-) |
| **Data Science** | **Cancer Patients EDA** | Python, Pandas, Matplotlib, Seaborn | [View Repo](https://github.com/dopaminechillzz/EDA-Project-on-Cancer-Patients-Data) |
| **Data Visualization** | **Spotify Analytics Dashboard** | Power BI, Custom Data Modeling | [View Repo](https://github.com/dopaminechillzz/Spotify-Dashboard-using-Power-BI) |
| **Data Engineering** | **Uber Analytics Dashboard** | Mage AI, Google Cloud Platform (GCP), BigQuery, Looker Studio | [View Repo](https://github.com/dopaminechillzz/Uber-Analytics-Dasboard) |
| **Database Analytics** | **Electronics-EDA using SQL** | PostgreSQL, Data Profiling, DB querying | [View Repo](https://github.com/dopaminechillzz/ELECTRNOICS-EDA-SQL) |

---

## 💻 Local Quickstart

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed:

```bash
node --version # Should be 18.x or higher
```

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/dopaminechillzz/[portfolio-repo-name].git
   cd [portfolio-repo-name]
   ```
2. Install npm pack dependencies:
   ```bash
   npm install
   ```

### Run Locally

Start the local Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) inside your web browser.

---

## ⚡ Deployment

This layout is fully optimized to compile and deploy on **Vercel**:

1. Create a new project in your [Vercel Dashboard](https://vercel.com/new).
2. Authorize and import this repository.
3. Keep default settings intact and click **Deploy**.
