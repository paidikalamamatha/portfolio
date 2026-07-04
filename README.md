# Paidikala Mamatha - Personal Portfolio

A world-class, premium, and highly interactive developer portfolio website designed for **Paidikala Mamatha** (Computer Science & Engineering Student, Aspiring Software Developer, and Data Analytics Enthusiast).

This portfolio features a futuristic dark glassmorphic design system, smooth scroll interpolation, custom canvas particles, real-time filters, interactive SVG skill visualizations, and standard responsive typography.

---

## 🛠️ Technology Stack

- **Core**: React 19 + Vite (built in JavaScript)
- **Styling**: Tailwind CSS v4 featuring the new `@tailwindcss/vite` plugin compilation
- **Animations**: Framer Motion (for entrance loaders, layouts, and scrolls) and Lenis Smooth Scroll
- **Icons**: Lucide React Icons
- **Integrations**: EmailJS (Contact form transmission) and Google Maps API (Location embed iframe)
- **Alerts**: React Hot Toast
- **Performance & Utilities**: React Type Animation, React CountUp, React Intersection Observer, and React Parallax Tilt
- **Linter**: Oxlint (configured with 0 warnings/errors)

---

## 📁 Architecture & File Layout

```
src/
├── assets/          # Static local file assets (favicon, images)
├── components/      # Reusable interactive components
│   ├── LoadingScreen.jsx       # Animated entrance load progress bar
│   ├── InteractiveCursor.jsx   # Magnetic lagging cursor trailing glow
│   ├── ScrollProgress.jsx      # Top-aligned scroll depth tracker
│   ├── Navbar.jsx              # Sticky glassmorphic header with theme toggles
│   ├── Footer.jsx              # Bottom brand layout and back-to-top shortcut
│   ├── HackerRankCard.jsx      # Visual coding profile badge widget
│   └── SkillsRadar.jsx         # Custom SVG spider chart data visualization
├── data/            # Central JSON database for editing content
│   └── portfolioData.json      # Single file to change bio, projects, skills, etc.
├── sections/        # Single-page layout sections
│   ├── Hero.jsx                # Typewriter intro, floating canvas particles, 3D code block
│   ├── About.jsx               # B.Tech bio, CGPA progress gauge, Why Hire Me items
│   ├── Education.jsx           # Vertical animated milestone timeline
│   ├── Skills.jsx              # Category tab sheets with animated progress rings
│   ├── Projects.jsx            # Real-time search query and category filters
│   ├── Services.jsx            # 4 service domains with hover highlight states
│   ├── Stats.jsx               # Counter metrics using react-intersection-observer
│   ├── Certifications.jsx      # AWS Academy Foundations visual credential panel
│   ├── Achievements.jsx        # Hackathon RGM CodeQuest '24 visual showcase
│   ├── FAQ.jsx                 # Collapsible accordions for recruiters
│   ├── Blog.jsx                # Mock article cards with mock click notifications
│   └── Testimonials.jsx        # Scrollable mentor recommendation slider panels
├── pages/           # Pages & Routes
│   ├── Home.jsx                # Single page compiler with smooth scroll
│   └── NotFound.jsx            # Futuristic 404 navigation loss panel
├── App.jsx          # Entry router mapping and notifications registry
└── index.css        # Tailwind directive core, design variables, scrollbar styling
```

---

## ⚙️ Local Development Setup

### Prerequisites
- Node.js LTS (v20+ or v24+ recommended)
- NPM (v10+ or v11+)

### Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   cd Portfolio
   ```
2. Install the production and development dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Boot up the local hot-reload development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

### Compilation & Build
To compile the minified and optimized production bundle:
```bash
npm run build
```
The output build will be compiled into the `dist` directory.

### Linting
To check syntax and clean styling formats:
```bash
npm run lint
```

---

## 📧 EmailJS Setup Guide

To enable form submissions to route directly to your personal inbox:
1. Register for a free account at [EmailJS](https://www.emailjs.com/).
2. Connect your email service provider (e.g., Gmail) to obtain a **Service ID**.
3. Create a **Template ID** with target keys matching:
   - `{{from_name}}` (sender's name)
   - `{{from_email}}` (sender's address)
   - `{{subject}}` (email subject line)
   - `{{message}}` (message body)
4. Retrieve your **Public Key** from the Account API settings.
5. In `src/sections/Contact.jsx` (lines 28–30), replace the placeholders with your actual keys:
   ```javascript
   const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';
   const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID';
   const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';
   ```

---

## 🚀 Deployment Guide

### Vercel
1. Install Vercel CLI globally or sign up on [Vercel](https://vercel.com).
2. Connect your GitHub repository to Vercel.
3. Configure the following project parameters:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Vercel will build and host the static portfolio on a secure URL.

### Netlify
1. Create an account at [Netlify](https://www.netlify.com).
2. Create a new site from your Git repository.
3. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Create a file named `_redirects` in the `public` folder with the following content to handle React Router fallbacks on page reloads:
   ```text
   /*   /index.html   200
   ```
5. Deploy.
