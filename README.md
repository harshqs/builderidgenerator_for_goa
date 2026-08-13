# HH Goa 2026 Frame & ID Card Generator

> A premium web tool to generate shareable HH Goa 2026 Builder ID Cards and PFP Frames for X/Twitter

Built for the **Hacker House Goa 2026** hackathon shortlisting task.

## ✨ Features

- **5-second animated splash screen** with floating geometric shapes
- **Two generator modes:**
  - **Builder ID Card** (960×580px landscape lanyard badge)
  - **PFP Frame** (700×700px circular profile picture overlay)
- **Premium design:**
  - Professional color palette: deep greens, teal, yellow, hot pink
  - Enhanced QR code with colored corner markers
  - Geometric dot patterns and gradients
  - 3D floating elements on homepage
- **Smooth UX:**
  - Photo upload with drag & drop
  - Advanced crop with zoom (3:4 portrait for ID, 1:1 for PFP)
  - Auto-generated Builder Class & ID
  - Form with quick-pick chips for role/stack
- **Instant canvas rendering** — no server, all browser-side
- **1-click download** PNG + pre-filled X share with `#FrameInGoa`
- **Mobile-responsive** throughout

## 🎨 ID Card Design

**Landscape lanyard badge (960×580px):**

- **Left panel (45%)** — green gradient branding section:
  - 2:47PM STUDIO logo
  - Giant "HACKER HOUSE गोवा" title (78px Bebas Neue)
  - Rotated pink गोवा badge with glow
  - Event details card (date/location)
  - Enhanced QR code with colored position markers (pink/yellow/teal corners)
  - Geometric dot pattern overlay
  - Yellow top + teal bottom accent stripes
  
- **Right panel (55%)** — photo + info section:
  - Top 58%: Portrait photo (rounded corners, deep shadow) with yellow BUILDER badge
  - Bottom 42%: Cream info panel
    - Name (large bold)
    - Role (teal pill badge)
    - 2×2 grid: Builder ID / Stack / From / Class
    - Pink `#FRAMEINGOA` pill at bottom

## 🚀 Tech Stack

- **React 19** + **TypeScript**
- **Vite** for blazing-fast HMR
- **Canvas API** for image generation
- **react-easy-crop** for photo cropping
- Pure CSS animations (no external animation libs)

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Project Structure

```
src/
├── components/
│   ├── SplashScreen.tsx/css    # 5-second animated intro
│   ├── HomePage.tsx/css        # Landing with 3D canvas floaters
│   ├── GeneratorPage.tsx/css   # Main flow orchestrator
│   ├── CropStep.tsx/css        # Photo crop with zoom
│   ├── FormStep.tsx/css        # Info form with chips
│   └── ResultStep.tsx/css      # Preview + download + share
├── canvas/
│   ├── drawIDCard.ts           # Landscape badge renderer
│   └── drawPFPFrame.ts         # Circular frame renderer
├── App.tsx                     # Root with splash → home flow
├── main.tsx                    # Entry point
└── index.css                   # Global styles + CSS vars
```

## 🎯 Key Implementation Details

### Canvas Rendering
- **ID Card**: 960×580px landscape, all content positioned absolutely to avoid clipping
- **PFP Frame**: 700×700px with multi-ring borders, badges, side pills
- Both use crisp PNG output (0.95 quality) with proper shadows and gradients

### Photo Cropping
- ID Card: 3:4 portrait aspect (480×640 output) for right panel
- PFP Frame: 1:1 circular (600×600 output)
- Uses `react-easy-crop` with zoom control and pixel-perfect extraction

### Splash Screen
- 5-second timer with smooth progress bar
- Floating colored blob shapes with blur
- Multi-layer animations (fade, slide, bounce, glow)
- Auto-transitions to homepage

### Homepage 3D
- Animated canvas layer: isometric cubes, spheres, pyramids, rings
- 40 drifting particle sparkles
- Continuous rotation + bobbing on sine waves
- Two floating mini-card decorations with CSS 3D transforms

## 🌐 Deployment

This is a **static SPA** — deploy anywhere:

```bash
npm run build
# Upload dist/ to Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.
```

## 📄 License

Built for HH Goa 2026 hackathon. All branding/marks belong to Hacker House.

---

**Live demo:** Open `http://localhost:5174` after running `npm run dev`

**Questions?** Check the [HH Goa 2026 task details](https://hackhouse.com) or reach out to 2:47 PM Studio.
