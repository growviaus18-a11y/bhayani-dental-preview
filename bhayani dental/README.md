# Bhayani Dental Clinic & Implant Center — Website

> Cinematic, scroll-driven React + Vite website with Three.js 3D tooth, GSAP ScrollTrigger, Lenis smooth scroll, and premium dark-luxury design.

---

## ⚡ Quick Start (Run Locally)

Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🚀 Deploy to Live (Production Build)

```bash
npm install
npm run build
```

The `dist/` folder is your deployable static site. Upload it to any host:

| Host | Steps |
|------|-------|
| **Vercel** | `npx vercel --prod` or drag `dist/` to [vercel.com](https://vercel.com) |
| **Netlify** | Drag & drop `dist/` to [netlify.com/drop](https://app.netlify.com/drop) |
| **cPanel / Hostinger** | Upload `dist/` contents to `public_html/` via File Manager |
| **GitHub Pages** | Push `dist/` as `gh-pages` branch |

---

## 📁 Project Structure

```
bhayani-dental/
├── index.html                    # HTML entry + SEO meta + JSON-LD schema
├── vite.config.js                # Vite config with code splitting
├── package.json                  # Dependencies
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                  # React root
    ├── index.css                 # Full design system + animations
    ├── App.jsx                   # Root: Lenis, cursor, loader, Three.js canvas
    ├── hooks/
    │   └── useTooth3D.js         # Three.js 3D tooth scene + GSAP stage transitions
    └── components/
        ├── Navbar.jsx            # Sticky scroll-aware navbar
        ├── Hero.jsx              # Hero with GSAP intro animations
        ├── Problem.jsx           # Problem section — left/right layout
        ├── Technology.jsx        # 8-card services grid
        ├── Transformation.jsx    # Before/After drag slider + gold shimmer
        ├── Testimonials.jsx      # Drag-scroll review cards
        ├── Clinic.jsx            # Pillars + services + doctor card
        ├── CTA.jsx               # Final call-to-action
        ├── FAQ.jsx               # Accordion FAQ with schema.org markup
        ├── Footer.jsx            # Footer with links and hours
        └── FloatingCTA.jsx       # Sticky WhatsApp + Book buttons
```

---

## ✨ Features

- **3D Tooth** — Three.js procedural tooth that travels and transforms across all 7 sections
- **GSAP ScrollTrigger** — Smooth, timed animations per section
- **Lenis Smooth Scroll** — Buttery 60fps inertia scrolling
- **Before/After Slider** — Draggable smile comparison
- **Drag-to-Scroll Reviews** — 8 real-feel testimonial cards
- **Custom Cursor** — Teal glow dot + ring follower (desktop)
- **Page Loader** — Brand loader with animated progress bar
- **WhatsApp Floating Button** — Opens pre-filled WhatsApp chat
- **Mobile Sticky CTA** — Bottom bar with Call + Book buttons
- **Full SEO** — H1, meta tags, JSON-LD Dentist + FAQ schema
- **Responsive** — Mobile-optimized with emoji tooth fallback

---

## 📞 Contact Details (Pre-configured)

- **Phone**: +91 91525 25282
- **WhatsApp**: https://wa.me/919152525282
- **Location**: Surat, Gujarat

To update these, search for `+919152525282` across all component files.

---

## 🎨 Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Navy | `#0B1C2D` | Background |
| Electric Teal | `#0FB9B1` | Primary accent, glows |
| Soft Gold | `#C6A75E` | Highlights, shimmer |
| White | `#F5F0EB` | Text, tooth |
