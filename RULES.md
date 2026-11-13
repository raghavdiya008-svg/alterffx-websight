# Project Rules, Architectural Learnings & Engineering Guidelines
**Workspace:** `valence-haute-intelligence` (ALTER Editorial Suite — `@alter.ffx`)  
**Maintained by:** Antigravity Pairing Assistant  
**Last Updated:** 2026-11-13  

---

## 1. Executive Summary & Core Philosophy

This website was engineered as a high-end, bespoke portfolio and client conversion engine for **ALTER Studio** (motion designer and video editor specializing in Premiere Pro, After Effects, 3D motion, and high-retention long/short-form edits).

Throughout the design and engineering iterations—from the initial Carrd page migration to the liquid glass editorial suite—several crucial engineering, design, and performance principles were discovered. 

This document codifies **everything learned** and establishes the **strict permanent rules** that must be observed for any future features, maintenance, or redesigns.

---

## 2. Hard Architectural Rules (Non-Negotiable)

### Rule 1: Zero Backend Dependencies (100% Client-Side Boundary)
* All functionality (rates, theatrical viewer, audio engine, interactive loupe, modals) must remain strictly client-side within `src/`.
* Do not introduce server functions, databases, or API routes. The application must deploy cleanly as a static bundle on Vercel, Cloudflare Pages, or any edge CDN.

### Rule 2: Strict Styling via Tailwind CSS v4 Tokens (No Inline CSS)
* **Never use inline styles** (`style={{ ... }}`).
* All visual properties must use Tailwind CSS v4 semantic utility classes and design tokens defined in `src/index.css`:
  * `--color-warm-bisque`: `#EDCFB5` (Paper base background)
  * `--color-primary-mocha`: `#9A7562` (Brand primary)
  * `--color-primary-mocha-hover`: `#86614E`
  * `--color-secondary-taupe`: `#B79F93`
  * `--color-espresso-ink`: `#241812` (High-contrast typography)
  * `--color-espresso-secondary`: `#6D5548`
  * `--font-sans`: `Montserrat`, sans-serif
  * `--font-mono`: `IBM Plex Mono`, monospace

### Rule 3: Zero Horizontal Layout Overflow
* The document root uses `overflow-x: clip`.
* Every component must be tested and verified to produce `hasOverflow: false` across all viewports:
  * **375px** (Mobile iPhone SE / mini)
  * **768px** (Tablet / iPad)
  * **1280px** (Standard Desktop / Laptop)
  * **3840px** (4K UHD)
* Always use `max-w-*`, `w-full`, `break-words`, and flex/grid auto-wrapping on text badges and metadata chips.

### Rule 4: Browser Audio Autoplay Compliance & Politeness
* Never autoplay background music or sound effects without an explicit user gesture.
* `AudioContext` and HTML5 Audio in `src/lib/audioEngine.ts` must start muted (`isMuted = true`).
* Always employ smooth exponential or linear gain ramp fades (avoid abrupt pop/click artifacts when toggling audio).

---

## 3. Critical Performance Discoveries & GPU Rules

During development, extreme performance profiling (targeting 60–120 FPS on constrained mobile GPUs and low-power hardware) revealed critical GPU traps:

### 1. The Gaussian Blur Cascade Trap
* **The Problem:** Hovering on a gallery card previously applied dynamic `blur-[0.3px]` across all other cards. This forced the GPU to re-rasterize and apply multi-pass gaussian blur shaders across deep DOM trees on every micro mouse movement, causing severe frame drops.
* **The Rule:** **Never blur sibling elements dynamically on hover.** Use hardware-accelerated opacity dimming (`opacity: 0.45, scale: 0.985`) instead.
* **Overdraw Elimination:** Never place duplicate `<img className="blur-xl scale-125">` behind thumbnails for ambient glow. Use lightweight CSS radial gradients (`bg-[radial-gradient(ellipse_at_center,...)]`) which render in a single pass at zero GPU shader cost.

### 2. Large Backdrop Filter Downscaling on Mobile
* **The Problem:** Massive `backdrop-filter: blur(24px)` layers over complex backgrounds kill mobile battery and frame rates.
* **The Rule:** Liquid glass containers must tune blur dynamically:
  * Desktop: `blur(14px)` to `blur(16px)` with subtle alpha.
  * Mobile (`@media (max-width: 768px)`): Reduce to `blur(8px)` with higher solid background opacity (`rgba(255, 255, 255, 0.75)`).

### 3. Ticking Render Loops & CPU Battery Drain
* **The Problem:** Unconstrained `requestAnimationFrame` or `setInterval` loops (such as timecode tickers or animated indicators) continue calculating frames even when scrolled far out of view.
* **The Rule:** All continuous tickers (e.g., `TimecodeTicker` in `src/components/Navbar.tsx`) must bind to an `IntersectionObserver`. When offscreen, completely suspend execution.

### 4. GPU Layer Promotion & Containment
* Promote heavy dynamic viewports (such as the Hero NLE monitor and video player canvases) to dedicated GPU compositing layers:
  * Use `transform-gpu`, `translateZ(0)`, and `will-change-transform`.
  * Apply `contain: content` or `contain: strict` to isolate re-paint boundaries from the rest of the document tree.

### 5. High-Performance Paper Texture Overlay
* The tactile paper grit texture in `body::before` utilizes lightweight SVG turbulence filters.
* It must remain fixed (`position: fixed`, `top: 0`, `left: 0`, `pointer-events: none`, `mix-blend-mode: multiply`, `transform: translateZ(0)`).
* Do not animate this texture; keep it tiled and static for instantaneous 120 FPS scroll smoothness.

---

## 4. UI/UX & Client Conversion Lessons

Real-world client experience and user testing revealed key behavioral patterns:

### 1. Frictionless Direct Booking vs. Complex Intake Forms
* **Discovery:** Multi-step booking dockets and complex inquiry forms increase bounce rates. Creative directors and YouTubers hiring an editor want immediate, direct dialogue.
* **Rule:** Replace complex docket forms with direct one-click channels:
  * **Discord DM / Server:** Primary channel for gaming, creators, and motion projects.
  * **Instagram DM:** `@alter.ffx` for brand partnerships and quick inquiries.
  * One-click "Copy Inquiry Brief" button to allow clients to paste pre-structured project scope into DMs in seconds.

### 2. Honest Studio Promises (No False Automation Claims)
* **Discovery:** Automated badges claiming *"Reply within 2 hours"* create unrealistic pressure and damage trust when human schedules fluctuate.
* **Rule:** Emphasize authentic, reliable guarantees instead:
  * `IMMEDIATE CAPACITY: 24-48H FIRST CUT TURNAROUND`
  * Explicit delivery turnaround per tier (e.g., 2–3 days for Short Form, 3–5 days for Long Form).

### 3. Show, Don't Tell: Visual Proof of Craft
* **The Color Grade Loupe (`ColorGradeLoupe.tsx`):**
  * One of the highest-converting components. Allowing clients to drag an interactive split-slider between flat RAW camera log and finished graded footage demonstrates technical mastering immediately.
  * *Mobile Rule:* Must have `touch-none` and prevent accidental viewport drag conflicts.
* **Top-Level Video Positioning:**
  * The official master showreel must always be the top-most featured item in the hero slate and gallery.
  * Preserve authentic credits: After Effects 24, Premiere Pro, 3D product motion, and frame-synced sound design.

### 4. Theatrical Cinema Experience (`CinematicTheater.tsx`)
* A full-screen, lights-off theater mode allows potential clients to preview cuts in DCI 16:9 / 9:16 widescreen without distraction.
* Always provide easy keyboard (`Escape`) and click-away exit triggers.

---

## 5. Animation & Motion Design Standards (Framer Motion)

1. **Spring Physics Over Linear Easing:**
   * Use natural spring physics for UI interactions (`stiffness: 380`, `damping: 30`, or cubic bezier `[0.16, 1, 0.3, 1]`).
2. **Shared Layout Transitions (`layoutId`):**
   * Use `layoutId` for sliding pill highlights (e.g., `navbarHoverPill` in Navbar and `activeCategoryPill` in Works Gallery) to achieve fluid tactile feedback without DOM layout shifts.
3. **Hardware Acceleration Guardrail:**
   * Only animate transform (`x`, `y`, `scale`) and `opacity`. Never animate `width`, `height`, `margin`, or `padding` directly.
4. **Accessibility (`prefers-reduced-motion`):**
   * Ambient liquid orb background animations and heavy hover transforms must respect `@media (prefers-reduced-motion: reduce)` by disabling infinite motion.

---

## 6. Pre-Commit / Build Verification Checklist

Before deploying or committing changes to this repository, run the following verification steps:

- [ ] **Typecheck & Build:** `npm run build` passes with Exit Code 0 and zero TypeScript or Vite errors.
- [ ] **Horizontal Bounds:** Verify `scrollWidth <= innerWidth` at 375px, 768px, 1280px, and 3840px.
- [ ] **Interactive Flows:**
  - [ ] Mobile hamburger menu opens, staggers items, and closes cleanly without scroll bleed.
  - [ ] Works Gallery category filters switch active pill smoothly.
  - [ ] Color Grade Loupe slider drags smoothly on mouse and touch.
  - [ ] Project Modals open with video stream and close cleanly.
  - [ ] Audio toggle respects user intent and toggles mute state gracefully.
  - [ ] Discord and Instagram DM links point to authentic destinations (`@alter.ffx`).
- [ ] **Zero Inline CSS:** No `style={{ ... }}` blocks introduced.
