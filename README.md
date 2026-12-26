# SkillSwap

A modern, responsive peer-to-peer skill exchange platform built for students to discover new skills, share what they know, and learn collaboratively — no backend or database required.

> **Note:** Statistics (500+ Students, 100+ Skills, 1,000+ Skill Exchanges) and student testimonials shown on the page are illustrative sample content created for this frontend assessment project.

## Preview Screenshots

Screenshots captured after building and testing are stored in the [`screenshots/`](./screenshots) folder:
- `desktop-home.png` — Desktop (1440px) hero & navigation
- `desktop-explore.png` — Explore Skills grid, search & category filters
- `desktop-form.png` — Exchange submission form & LocalStorage saved requests panel
- `mobile-view.png` — Mobile (375px) responsive layout

## Features

- **Modern SaaS UI**: Clean white and light lavender palette anchored in deep purple (`#6C4CEB`) with `Inter` and `Poppins` typography.
- **Sticky Responsive Navbar**: Active section highlighting, smooth scroll links, Get Started CTA, and mobile hamburger menu.
- **Hero Section**: Custom collaborative illustration, primary/secondary CTAs, and viewport-triggered animated statistics (marked as illustrative).
- **Explore Skills (8 Cards)**: Web Development, UI/UX Design, Public Speaking, Graphic Design, Video Editing, Python Programming, Digital Marketing, and Photography — each with unique icons, category badges, hover animations, and a **Learn More** detail modal.
- **Combined Search & Category Filtering**: Live keyword search and category chips (`All`, `Technology`, `Design`, `Communication`, `Creative`, `Business`) working together with a result counter and friendly empty state.
- **How It Works**: Clear three-column onboarding flow with icons and step indicators.
- **Skill Exchange Submission Form**: Full required-field and email regex validation, loading state, success banner, automatic form reset, and LocalStorage persistence with an inline **Your Saved Requests** panel (supports deleting individual entries or clearing all).
- **Pre-filled Skill Requests**: Clicking **Request This Skill** inside any skill modal scrolls to the form and pre-fills *Skill I Want to Learn*.
- **Additional Polish**: Sample student testimonials, expandable FAQ accordion, toast notifications, back-to-top button, and responsive footer with social icons.

## Tech Stack

- **React 19** + **Vite 6**
- **JavaScript (ES6+)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Browser LocalStorage** for client-side request persistence

## Project Structure

```text
├── public/
│   ├── .htaccess               # Apache / HostPeppy SPA rewrite, GZIP & caching rules
│   └── favicon.svg             # Brand favicon
├── screenshots/                # Desktop & mobile verification screenshots
├── src/
│   ├── assets/
│   │   └── hero-collaboration.jpg
│   ├── components/
│   │   ├── BackToTop.jsx
│   │   ├── ExchangeForm.jsx
│   │   ├── ExploreSkills.jsx
│   │   ├── FAQ.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Logo.jsx
│   │   ├── Navbar.jsx
│   │   ├── SkillCard.jsx
│   │   ├── SkillModal.jsx
│   │   ├── Testimonials.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── skillsData.js
│   ├── hooks/
│   │   ├── useCountUp.js
│   │   └── useLocalStorage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── dist/                       # Production-ready static build
├── index.html
├── package.json
├── PROJECT_DOCUMENTATION.md    # Full step-by-step build & QA documentation
├── render.yaml                 # Render Static Site deployment blueprint
├── vercel.json                 # Vercel deployment & SPA rewrite config
├── vite.config.js
└── README.md
```

## Getting Started (Local Development)

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

This generates an optimized static bundle inside the `dist/` folder with relative asset paths (`base: './'`).

### Preview Production Build Locally

```bash
npm run preview
```

## Deploying on Vercel & Render

This repository includes ready-to-use configs for both platforms:

### Vercel (`vercel.json`)
1. Push this repository to GitHub.
2. Open [vercel.com](https://vercel.com) → **Add New → Project** → import the repository.
3. Click **Deploy** (Framework: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).

### Render (`render.yaml`)
1. Push this repository to GitHub.
2. Open [render.com](https://render.com) → **New → Static Site** (or **New → Blueprint**) → connect the repository.
3. Confirm Build Command: `npm run build`, Publish Directory: `dist`, and Rewrite `/*` → `/index.html`.

See [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md) for the complete architecture, step-by-step build log, and QA results.

## Deploying on HostPeppy Shared Hosting

SkillSwap is a pure static frontend (no Node.js server or database needed), making it ideal for HostPeppy cPanel shared hosting.

1. Run `npm run build` locally (a fresh `dist/` folder is already included in this repository).
2. Log in to your **HostPeppy cPanel** dashboard.
3. Open **File Manager** and navigate to `public_html/` (or your chosen subfolder/subdomain root).
4. Make sure hidden files (dotfiles) are visible in File Manager (**Settings → Show Hidden Files**).
5. Upload the **contents** of the `dist/` folder (not the `dist` folder itself) into `public_html/`:
   - `index.html`
   - `favicon.svg`
   - `.htaccess`
   - `assets/` (CSS, JS, and hero illustration)
6. Visit your domain in a browser and confirm everything loads cleanly, images appear, search/filters work, and form submissions persist across page refreshes.

> **Tip:** If deploying inside a subfolder such as `public_html/skillswap/`, update `RewriteBase /` in `.htaccess` to `RewriteBase /skillswap/`.

## GitHub Readiness

- `.gitignore` excludes `node_modules/`, `.env*`, editor files, and logs.
- No secrets, API keys, or backend credentials are present anywhere in the project.
# SkillSwap
