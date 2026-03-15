# 🚀 Front-End Developer Portfolio

A modern, responsive, and premium-looking portfolio website built with **React.js + Vite + TailwindCSS + Framer Motion**.

---

## ✨ Features

- ⚡ **Vite** — lightning-fast dev server & production builds
- 🎨 **TailwindCSS** — utility-first styling with custom design tokens
- 🎭 **Framer Motion** — smooth scroll animations, staggered reveals, hover micro-interactions
- 🌙 **Dark Mode Toggle** — persisted via `localStorage`, respects OS preference
- 💎 **Glassmorphism UI** — frosted-glass cards, soft gradients, subtle shadows
- 📱 **Fully Responsive** — mobile, tablet, and desktop layouts
- 🔤 **Custom Fonts** — Syne (display) + Outfit (body) from Google Fonts
- ✅ **Contact Form** — client-side validation with animated success state

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── FadeIn.jsx          # Scroll-triggered fade animation wrapper
│   │   ├── Navbar.jsx          # Sticky navbar with mobile drawer & dark toggle
│   │   └── SectionHeader.jsx   # Reusable eyebrow + heading component
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/light mode state + localStorage
│   ├── sections/
│   │   ├── Hero.jsx            # Hero with animated code card & floating orbs
│   │   ├── About.jsx           # About me + highlight cards
│   │   ├── Skills.jsx          # Tech skill cards with animated progress bars
│   │   ├── AITools.jsx         # AI tools showcase
│   │   ├── DevTools.jsx        # Development environment tools
│   │   ├── Projects.jsx        # Project cards with GitHub + Live Demo links
│   │   ├── Contact.jsx         # Contact info + validated form
│   │   └── Footer.jsx          # Footer with social links & back-to-top
│   ├── styles/
│   │   └── index.css           # Global styles, Tailwind layers, utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js** v18+ and **npm** v9+

### Installation & Development

```bash
# 1. Navigate into the project folder
cd portfolio

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Production Build

```bash
# Build for production (outputs to /dist)
npm run build

# Preview the production build locally
npm run preview
```

---

## 🎨 Customisation Guide

### Personal Information
Update the following in each section file inside `src/sections/`:

| File | What to change |
|------|---------------|
| `Hero.jsx` | Name, tagline, tech badges, social links |
| `About.jsx` | Bio text, tech stack chips |
| `Skills.jsx` | Skill names, levels (0–100) |
| `AITools.jsx` | Tools list and descriptions |
| `DevTools.jsx` | Dev environment tools |
| `Projects.jsx` | Project titles, descriptions, GitHub/demo URLs |
| `Contact.jsx` | Email, GitHub, LinkedIn, location |
| `Footer.jsx` | Social links, brand name |
| `Navbar.jsx` | Brand name/logo |

### Colors & Fonts
Edit `tailwind.config.js` to change the color palette or font families.
The main accent colors are `azure` (blue) and `violet` (purple).

### Dark Mode
Dark mode is toggled via the moon/sun button in the Navbar.
Preference is saved to `localStorage` automatically.

---

## 📦 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | ^18.3 | UI library |
| Vite | ^5.4 | Build tool |
| TailwindCSS | ^3.4 | Styling |
| Framer Motion | ^11 | Animations |
| React Icons | ^5.2 | Icon library |
| React Scroll | ^1.9 | Smooth scroll navigation |

---

## 📄 License

MIT — free to use and modify for your own portfolio.

---

*Built with ❤️ using React + Vite + TailwindCSS + Framer Motion*
