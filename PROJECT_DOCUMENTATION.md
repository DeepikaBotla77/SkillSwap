# SkillSwap — Complete Project Documentation

This document explains **what was built**, **how it was built step by step**, **how it was tested**, and **how to upload it to GitHub and deploy live links on Vercel, Render, and HostPeppy**.

---

## 1. Project Overview

**SkillSwap** is a modern, responsive, peer-to-peer student skill exchange web application built as a Web Developer Assessment project.

- **Goal:** Let students discover skills they want to learn, share skills they can teach, and submit exchange requests without needing a paid course or backend server.
- **Architecture:** 100% static client-side Single Page Application (SPA) with browser `localStorage` persistence.
- **Honest Demo Labeling:** The hero numbers (`500+`, `100+`, `1,000+`) and the 3 student testimonials are clearly labeled inside the UI as illustrative/sample content.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **UI Library** | React 19 | Component-based architecture & state management |
| **Build Tool** | Vite 6 | Fast dev server, HMR, and optimized static production build |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first responsive layout, custom `@theme` tokens, animations |
| **Icons** | Lucide React (`^0.469.0`) | Consistent, crisp vector icons across cards, nav, modal, and footer |
| **Persistence** | Browser `localStorage` | Stores submitted skill exchange requests across page refreshes |
| **Typography** | Google Fonts (`Inter`, `Poppins`) | Clean modern SaaS hierarchy |
| **Hosting Ready** | Vercel, Render, HostPeppy (Apache) | Pre-configured with `vercel.json`, `render.yaml`, and `public/.htaccess` |

---

## 3. Folder Structure

```text
Web Task/
├── public/
│   ├── .htaccess                  # Apache/HostPeppy SPA rewrite, GZIP & cache headers
│   └── favicon.svg                # Custom SkillSwap brand SVG favicon
├── screenshots/
│   ├── desktop-home.png           # 1440px desktop hero & navbar
│   ├── desktop-explore.png        # 1440px skills grid, search & category filters
│   ├── desktop-form.png           # 1440px submission form & success banner
│   └── mobile-view.png            # 375px mobile responsive layout
├── src/
│   ├── assets/
│   │   └── hero-collaboration.jpg # Custom illustration of students exchanging skills
│   ├── components/
│   │   ├── BackToTop.jsx          # Floating smooth-scroll back-to-top button
│   │   ├── ExchangeForm.jsx       # Form with validation, loading state & saved requests panel
│   │   ├── ExploreSkills.jsx      # Search input, category filter chips, grid & empty state
│   │   ├── FAQ.jsx                # Accessible expandable accordion
│   │   ├── Footer.jsx             # CTA ribbon, nav links, social icons & copyright
│   │   ├── Hero.jsx               # Headline, subtitle, CTAs, illustration & animated stats
│   │   ├── HowItWorks.jsx         # 3-step student onboarding flow
│   │   ├── Logo.jsx               # Brand icon mark + SkillSwap wordmark
│   │   ├── Navbar.jsx             # Sticky header, active section indicator & mobile menu
│   │   ├── SkillCard.jsx          # Individual skill card with hover effect & Learn More
│   │   ├── SkillModal.jsx         # Detail modal with topics, pace & pre-fill CTA
│   │   ├── Testimonials.jsx       # 3 sample student testimonials
│   │   └── Toast.jsx              # Animated status notifications (success/info/error)
│   ├── data/
│   │   └── skillsData.js          # Skills (8), categories, steps, sample testimonials & FAQs
│   ├── hooks/
│   │   ├── useCountUp.js          # Viewport-triggered animated number counter
│   │   └── useLocalStorage.js     # Safe JSON localStorage state hook
│   ├── App.jsx                    # Root layout wiring modal, pre-fill, toast & sections
│   ├── index.css                  # Tailwind v4 import, theme palette & keyframe animations
│   └── main.jsx                   # React 19 entry point
├── dist/                          # Production-ready compiled static bundle
├── .gitignore                     # Excludes node_modules/, .env*, logs & IDE files
├── index.html                     # HTML entry with meta tags & Google Fonts
├── package.json                   # Scripts & dependencies
├── PROJECT_DOCUMENTATION.md       # This full build & deployment guide
├── README.md                      # Quick overview & setup guide
├── render.yaml                    # Render Static Site deployment blueprint
├── vercel.json                    # Vercel deployment & SPA rewrite config
└── vite.config.js                 # Vite config with relative base ('./')
```

---

## 4. How the Project Was Built (Step-by-Step)

### Step 1: Project Setup & Configuration
- Configured `package.json` with React 19, Vite 6, Tailwind CSS v4, `@vitejs/plugin-react`, `@tailwindcss/vite`, and `lucide-react`.
- Set `base: './'` inside `vite.config.js` so built assets use relative paths — compatible with HostPeppy root/subfolder hosting, Vercel, and Render.
- Added SEO meta tags, theme color (`#6C4CEB`), `Inter` + `Poppins` Google Fonts, and smooth scrolling in `index.html`.
- Created custom brand `public/favicon.svg` and Apache `public/.htaccess` for SPA fallback, GZIP compression, and caching.

### Step 2: Design System & Hero Illustration
- Defined the SaaS color palette and tokens in `src/index.css`:
  - Primary brand purple: `#6C4CEB` (`--color-brand-500`)
  - Secondary accents: soft blue (`#4F7DF3`) and light lavender (`#F8F7FF`)
  - Display font: `Poppins`; Body font: `Inter`
- Added custom mesh gradient, dot-grid backdrop, and subtle CSS keyframe animations (`float-slow`, `float-delayed`, `fade-up`, `scale-in`, `toast-in`), respecting `prefers-reduced-motion`.
- Created a custom 4:3 editorial illustration (`src/assets/hero-collaboration.jpg`) showing students exchanging tech and creative skills, matching the purple/lavender/blue theme with no distracting text inside the image.

### Step 3: Structured Data & Custom Hooks
- Centralized all content in `src/data/skillsData.js`:
  - 8 required skills (`Web Development`, `UI/UX Design`, `Public Speaking`, `Graphic Design`, `Video Editing`, `Python Programming`, `Digital Marketing`, `Photography`) with unique Lucide icons, color themes, duration, level, learning topics, and exchange tips.
  - 6 filter categories (`All`, `Technology`, `Design`, `Communication`, `Creative`, `Business`).
  - 3 onboarding steps, 3 sample student testimonials, and 5 FAQs.
- Built `useCountUp.js` using `IntersectionObserver` + cubic ease-out animation (950ms duration, reduced-motion safe).
- Built `useLocalStorage.js` with safe `try/catch` JSON parsing and a `clearValue` helper.

### Step 4: Modular UI Components & Features
- **Navbar (`Navbar.jsx`):** Sticky frosted-glass header with active-section scroll tracking, smooth anchor links, `Get Started` button, and full-width mobile hamburger drawer that locks background scroll while open.
- **Hero (`Hero.jsx`):** Headline (*"Learn Something New. Teach What You Know."*), subtitle, dual CTAs, custom illustration with floating badges, and animated illustrative statistics (`500+`, `100+`, `1,000+`).
- **Explore Skills (`ExploreSkills.jsx` + `SkillCard.jsx`):** Live search by keyword combined with category filter chips using `useMemo`, result counter, one-click reset, and friendly empty state when nothing matches.
- **Skill Detail Modal (`SkillModal.jsx`):** Keyboard-accessible (`Escape` to close, click backdrop to close) modal showing pace, level, sample interest, key topics, exchange tip, and a **Request This Skill** CTA that scrolls to the form and pre-fills *Skill I Want to Learn*.
- **How It Works (`HowItWorks.jsx`):** Three-column layout (`Discover Skills`, `Share Your Knowledge`, `Connect and Exchange`) with a dashed desktop connector line.
- **Skill Exchange Form (`ExchangeForm.jsx`):**
  - Fields: `Full Name`*, `Email Address`*, `Skill I Can Teach`*, `Skill I Want to Learn`*, `Experience Level` (`Beginner` / `Intermediate` / `Advanced`), `Additional Message` (optional).
  - Features autocomplete `<datalist>` suggestions, strict required + email regex validation, inline error alerts, 650ms loading spinner submit state, exact required success message (*"Your skill exchange request has been submitted successfully! Get ready to learn and share."*), automatic form reset, and a **Your Saved Requests** grid backed by `localStorage` with individual delete and **Clear All** buttons.
- **Sample Testimonials (`Testimonials.jsx`) & FAQ (`FAQ.jsx`):** Clearly labeled sample stories and accessible smooth-animated accordion (`aria-expanded`).
- **Polish Components:** `Toast.jsx` (auto-dismissing bottom notifications positioned so they never cover headers or the back-to-top button), `BackToTop.jsx`, and dark-accented `Footer.jsx`.

### Step 5: Build & Quality Verification
- Ran `npm install` cleanly and generated the production bundle with `npm run build` (`vite v6.4.6`, 1,596 modules transformed, zero errors):
  - `dist/index.html` — `1.18 kB` (`gzip: 0.63 kB`)
  - `dist/assets/index-tFETyQoQ.css` — `60.86 kB` (`gzip: 10.33 kB`)
  - `dist/assets/index--xJL4yGh.js` — `301.08 kB` (`gzip: 88.51 kB`)
  - `dist/assets/hero-collaboration-DAbFTc7f.jpg` — `471.99 kB`
- Verified the built production bundle via headless Chrome across desktop (`1440×900`), tablet (`768×1024`), and mobile (`375×812`):
  - **26/26 automated checks passed** on the initial QA run: page title, hero image load, no horizontal overflow on all 3 viewports, 8 initial cards, `Design` filter (2 cards), combined `Design` + `"figma"` search (1 card), empty state & reset, modal open & form pre-fill, empty form blocked (4 inline errors), invalid email rejected, valid submission + exact success banner + form reset + `localStorage` persistence after page reload + `Clear All`, FAQ toggle, back-to-top button, mobile hamburger menu open/close, zero console errors, zero failed network requests.
  - Visually inspected all 4 captured screenshots and applied 3 polish fixes: balanced hero headline line break (with a space for screen readers), faster stat count-up (`950ms`), and moved toast notifications to the bottom edge beside the back-to-top button so they never overlap mobile headings.

---

## 5. How to Run Locally

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 6. How to Upload to GitHub

1. Create a new **public** repository on [github.com/new](https://github.com/new) named `skillswap` (leave README/gitignore unchecked since this project already has them).
2. In your project folder (`Web Task`), run:

```powershell
git init
git add .
git commit -m "Build SkillSwap peer-to-peer skill exchange platform"
git branch -M main
git remote add origin https://github.com/<your-username>/skillswap.git
git push -u origin main
```

> **Security check:** `.gitignore` already excludes `node_modules/`, `.env*`, and editor/log files so nothing sensitive gets pushed.

---

## 7. How to Deploy for a Live Link

### Option A: Vercel (Fastest — Recommended)
This repo includes `vercel.json` pre-configured for Vite SPA builds.

1. Push the project to GitHub (Step 6).
2. Go to [vercel.com](https://vercel.com) → sign in with **GitHub**.
3. Click **Add New → Project** → import your `skillswap` repository.
4. Vercel auto-detects:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**.
6. In ~30–60 seconds you get a live link like: `https://skillswap-<id>.vercel.app`.

### Option B: Render (Static Site)
This repo includes `render.yaml` pre-configured as a Render Static Site blueprint.

1. Push the project to GitHub (Step 6).
2. Go to [render.com](https://render.com) → sign in with **GitHub**.
3. Click **New → Static Site** → connect your `skillswap` repository.
4. Use these settings (or click **New → Blueprint** to read `render.yaml` automatically):
   - Build Command: `npm run build`
   - Publish Directory: `dist`
5. Under **Redirects / Rewrites**, verify there is a rule:
   - Source: `/*` → Destination: `/index.html` → Action: **Rewrite**
6. Click **Create Static Site**.
7. You get a live link like: `https://skillswap.onrender.com`.

### Option C: HostPeppy Shared Hosting
1. Open HostPeppy **cPanel → File Manager → `public_html/`**.
2. Enable **Settings → Show Hidden Files** so `.htaccess` is included.
3. Upload the **contents** of `dist/` (`index.html`, `favicon.svg`, `.htaccess`, `assets/`).
4. If placed inside a subfolder (e.g., `public_html/skillswap/`), update `RewriteBase /` in `.htaccess` to `RewriteBase /skillswap/`.

---

## 8. Key Files Reference

- Main entry: `index.html`, `src/main.jsx`, `src/App.jsx`
- Design tokens & animations: `src/index.css`
- Skills, testimonials & FAQs data: `src/data/skillsData.js`
- Deployment configs: `vercel.json`, `render.yaml`, `public/.htaccess`, `vite.config.js`
- Screenshots: `screenshots/desktop-home.png`, `screenshots/desktop-explore.png`, `screenshots/desktop-form.png`, `screenshots/mobile-view.png`
