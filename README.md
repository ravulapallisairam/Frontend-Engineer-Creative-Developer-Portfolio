# Ravulapalli Sai Ram — Award-Worthy Portfolio

> A premium portfolio website built with vanilla HTML, CSS, and JavaScript — inspired by Stripe, Vercel, Linear, and Framer. Designed for senior frontend engineers targeting top product companies.

**[Live preview → open `index.html` in your browser]**

---

## ✦ Feature List

### Visual Design
- Aurora gradient mesh with animated floating blobs responding to mouse
- Glassmorphism frosted-glass cards with gradient borders
- Deep space dark theme with light theme toggle + localStorage persistence
- Gradient text, glow effects, CSS blend modes throughout
- Custom scrollbar styled to match brand palette
- SVG wave section dividers

### 3D & Canvas
- **Three.js hero scene** — 3,000 animated star particles with vertex colors, additive blending, wireframe icosahedra, and connection-line constellations
- Mouse-responsive camera parallax on the hero canvas
- Scroll-driven camera drift in the Three.js scene
- CSS 3D rotating cube in project card demo
- Particle canvas animation in project card (connected-dots network)

### Animations
- GSAP ScrollTrigger fade/slide/stagger reveals on every section
- Word-by-word hero title reveal (staggered keyframe animation)
- Skill bar fill animations triggered on scroll
- Animated counter (count-up) for statistics section
- CSS infinite floating animations on hero floater cards and avatar badges
- Aurora blob parallax driven by mouse position (lerp-smoothed)
- Marquee technology pill strip (CSS animation, pauses on hover)
- 3D card tilt effect on project & service cards (mouse-driven perspective)
- Timeline cards slide in from alternating sides
- Loading screen with animated progress bar

### Interactions
- **Custom cursor** — dot + ring with lerp-smoothed lag, hover expansion, colour shift, and cursor trail particles
- **Magnetic buttons** — subtle translate-toward-cursor on hover
- Ripple click effect on all primary/ghost buttons
- **Command palette** (Ctrl+K) — full fuzzy search, keyboard arrow navigation, Enter to execute
- Keyboard shortcuts: `T` theme, `G H/A/S/P/C` navigate, `?` hint toast
- Toast notification system (success / error / info, auto-dismiss, animated in/out)
- Project filter gallery with animated re-entry
- Project preview modals with scale-in animation
- Testimonials slider — prev/next buttons, dot indicators, touch swipe, auto-advance with pause-on-hover
- Contact form with real-time per-field validation and simulated async submit
- Mobile hamburger → full-screen nav drawer with blur backdrop
- Back-to-top button (appears after 600px scroll, animated)
- Scroll progress bar at top of viewport
- Active nav link highlighting via IntersectionObserver-style scroll tracking
- Dynamic navbar: transparent → frosted glass on scroll

### Sections (10 total)
1. **Hero** — Three.js canvas, animated title, floating metric cards, scroll hint
2. **About** — Avatar with pulsing rings, badges, animated tags
3. **Skills** — 4-category grid with animated progress bars + scrolling marquee
4. **Services** — 4-card grid, featured card with gradient border, hover-reveal link
5. **Projects** — Filterable 2-column grid, 3D/UI/code demos, modal previews
6. **Statistics** — Animated count-up counters, aurora background
7. **Timeline** — Alternating left/right cards with glowing dot track
8. **Testimonials** — Auto-advancing carousel with swipe support
9. **Contact** — Split layout: channels + validated form with loading state
10. **Footer** — Brand, nav, services, keyboard shortcut reference, social links

### Performance & Accessibility
- Semantic HTML5 throughout (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ARIA labels, roles, `aria-live` for toasts, `aria-modal` for dialogs
- `:focus-visible` keyboard navigation styles
- `prefers-reduced-motion` media query — disables all animations
- Lazy image loading via IntersectionObserver
- `will-change` only where needed, `depthWrite: false` on Three.js particle material
- Page visibility API pauses aurora animations when tab is hidden
- Mobile-first responsive with breakpoints at 480 / 768 / 1024px
- CSS `clamp()` for fluid typography and spacing
- Cross-browser: Chrome, Firefox, Safari, Edge

---

## 📁 Project Structure

```
project/
├── index.html          # Semantic HTML (956 lines)
├── css/
│   └── style.css       # Design system + all styles (2,385 lines)
├── js/
│   └── script.js       # All interactive JS (1,141 lines)
├── assets/
│   ├── images/         # Add project screenshots here
│   ├── icons/          # Add custom icons here
│   └── fonts/          # Add local fonts here (currently CDN)
└── README.md
```

---

## 🚀 Quick Start

```bash
# Option 1: Open directly
open index.html

# Option 2: Local dev server (recommended for Three.js)
npx serve .
# or
python3 -m http.server 3000
```

> **Note:** Three.js loads from CDN. Run via a local server to avoid CORS issues with canvas.

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Background | `#050816` |
| Accent Violet | `#7c3aed` |
| Accent Cyan | `#06b6d4` |
| Display Font | Space Grotesk |
| Body Font | Inter |
| Border Radius | 8 / 16 / 24 / 32px |
| Glass Blur | `blur(20px)` |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Ctrl+K` | Open command palette |
| `T` | Toggle dark/light theme |
| `G H` | Go to Hero |
| `G A` | Go to About |
| `G S` | Go to Skills |
| `G P` | Go to Projects |
| `G C` | Go to Contact |
| `?` | Show shortcut hint |
| `Esc` | Close modal/palette |

---

## 📦 External Dependencies (CDN)

| Library | Version | Use |
|---|---|---|
| GSAP | 3.12.5 | Scroll animations, counters |
| ScrollTrigger | 3.12.5 | Scroll-driven triggers |
| TextPlugin | 3.12.5 | Text animations |
| Three.js | r128 | Hero canvas, 3D scene |
| Google Fonts | — | Space Grotesk, Inter |

No build step. No npm. Pure HTML/CSS/JS. Drop in any server and ship.

---

## 🏆 GitHub Description

> Award-worthy frontend portfolio built with vanilla HTML, CSS & JavaScript. Features a Three.js particle hero, GSAP scroll animations, command palette (Ctrl+K), magnetic buttons, 3D card tilt, aurora glassmorphism UI, dark/light theme, filterable project gallery, and animated contact form. Zero build step — open and run.

**Topics:** `portfolio` `frontend` `javascript` `threejs` `gsap` `glassmorphism` `webgl` `animation` `creative-development` `dark-mode` `css-animations`
