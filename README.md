# Priti Shashikant Ahire — Developer Portfolio

Personal developer portfolio showcasing full-stack web applications, AI/ML and deep learning projects, cloud deployment work, technical skills, certifications, and academic background.

- **Live Deployment**: [priti-portfolio-peach.vercel.app](https://priti-portfolio-peach.vercel.app/)

---

## Highlights & Features

- **Modern Dark/Light Theme**: Deep obsidian-navy primary theme with persisted light/dark mode toggle and `prefers-reduced-motion` support.
- **Interactive Navigation**: Sticky navbar with active section tracking, scroll progress bar, responsive mobile drawer, back-to-top control, and `Ctrl+K` quick-navigation command palette.
- **Project Showcase & Modals**: Category filtering, technology/name search, bespoke architectural visuals, and detailed modals covering problem statements, solutions, architecture flows, and repository links.
- **Resume Preview & Download**: Built-in PDF preview modal and direct download for `public/Priti Ahire Resume.pdf`.
- **Contact Form**: Client-side validation with EmailJS support via environment variables (`.env.example`) and a direct `mailto:` fallback.

---

## Featured Projects

1. **StudyVault** — MERN cloud document management system with private AWS S3 storage (`users/` prefix), JWT HS256 security, Docker workflow, and AWS EC2 deployment.
2. **AI-Generated Image Detection System** — TensorFlow/Keras Convolutional Neural Network trained on the 120,000-image CIFAKE dataset.
3. **PreFlight** — AI/ML-powered analysis and matching project ([Shravani348/PreFlight](https://github.com/Shravani348/PreFlight)).
4. **Civic Issues Reporting & Resolution Platform** — Smart India Hackathon-related prototype built with React Native, React.js, Node.js, Express.js, and MongoDB.
5. **Agrishop** — Agriculture e-commerce web platform built with HTML, CSS, JavaScript, Tailwind CSS, PHP, and MySQL.
6. **Developer Career Intelligence System** — AI-powered repository and skill analysis platform in development (`Priti` branch).

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling & UI**: Tailwind CSS, shadcn/ui, Lucide React
- **Motion & Routing**: Framer Motion, React Router DOM
- **Contact**: `@emailjs/browser`
- **Testing & Linting**: Vitest, Testing Library, ESLint

---

## Project Structure

```text
priti-portfolio-main/
├── public/
│   ├── favicon.svg
│   ├── logo.png
│   └── Priti Ahire Resume.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── BrandLogo.tsx
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CommandPalette.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── hooks/
│   ├── pages/
│   └── test/
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

---

## Local Setup & Scripts

```bash
git clone https://github.com/Priti30-ai/priti-portfolio.git
cd priti-portfolio
npm install
npm run dev
```

### Optional EmailJS Configuration

Copy `.env.example` to `.env` and populate your EmailJS public credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Available Commands

- `npm run dev` — Start local Vite development server (`http://localhost:8080`)
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint across the codebase
- `npm test` — Run Vitest unit and UI tests

---

## Connect

- **Email**: [ahirepritiii@gmail.com](mailto:ahirepritiii@gmail.com)
- **GitHub**: [github.com/Priti30-ai](https://github.com/Priti30-ai)
- **LinkedIn**: [linkedin.com/in/ahire-priti](https://www.linkedin.com/in/ahire-priti)
- **LeetCode**: [leetcode.com/Priti_30](https://leetcode.com/Priti_30)
