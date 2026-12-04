# Portfolio Site Code Review

**Project:** Akash Dhanwate Portfolio  
**Date:** 2026-12-03  
**Review Type:** Comprehensive Bug & Improvement Analysis

---

## 📋 Executive Summary

The portfolio is a Next.js 14 single-page application with cinematic scroll animations, a frame-based video sequence, and modern styling. While visually impressive, there are **critical bugs, performance issues, accessibility gaps, and maintainability concerns** that need addressing before production deployment.

---

## 🔴 CRITICAL BUGS (Must Fix)

### 1. **Duplicate/Commented Code in `layout.tsx`**
**File:** `src/app/layout.tsx` (lines 1-104)
- **Issue:** Lines 1-104 contain a **complete duplicate of the layout component commented out**. This is dead code that bloats the file and causes confusion.
- **Impact:** Maintenance burden, potential build confusion, git noise.
- **Fix:** Remove lines 1-104 entirely.

### 2. **Broken Social Links in `Footer.tsx` and `social.ts`**
**File:** `src/components/Footer.tsx` (lines 134-155) & `src/data/social.ts` (lines 2-7)
- **Issue:** Footer uses correct URLs (`github.com/akash-dhanwate`, `linkedin.com/in/4kashdhanwate`, etc.) but `social.ts` has placeholder URLs (`yourusername`).
- **Impact:** Inconsistent data; if `social.ts` is used elsewhere, links break.
- **Fix:** Align `social.ts` with actual URLs from Footer.

### 3. **Missing `next.config.mjs` Image Configuration**
**File:** `next.config.mjs`
- **Issue:** No `images` configuration for remote images or optimization settings. Projects use `/images/image.png` which works locally but fails if images move to CDN.
- **Impact:** No image optimization, no remote domains configured, potential CORS issues in production.
- **Fix:** Add `images: { remotePatterns, formats, deviceSizes }` config.

### 4. **TypeScript Error in `TechSkillMarquee.tsx` - SVG Content Type**
**File:** `src/components/TechSkillMarquee.tsx` (lines 7-15, 19-24, etc.)
- **Issue:** The `icon` property uses JSX fragments `<>...</>` and raw SVG elements as React nodes, but TypeScript infers `React.ReactNode`. This works but isn't typed correctly.
- **Impact:** Type safety gaps, potential runtime errors if SVG structure changes.
- **Fix:** Type `icon` as `React.ReactNode` explicitly or create proper icon components.

### 5. **Hardcoded Duplicate Project Images**
**File:** `src/components/Projects.tsx` (lines 28, 40, 52, 64)
- **Issue:** All 4 projects use the **exact same image** (`/images/image.png`).
- **Impact:** Misleading UX, poor project differentiation, wasted bandwidth (641KB × 4 loads).
- **Fix:** Use unique project images or add placeholder logic.

### 6. **Missing Error Boundary for Canvas Animation**
**File:** `src/components/ScrollyCanvas.tsx`
- **Issue:** No error boundary wraps the canvas. If WebGL/Canvas fails (mobile Safari, old browsers), the entire hero section breaks silently.
- **Impact:** White screen / broken hero on unsupported devices.
- **Fix:** Add React Error Boundary or fallback UI.

---

## 🟠 HIGH PRIORITY ISSUES

### 7. **Massive Frame Sequence Payload (6.7 MB+)**
**Location:** `public/sequence/` (105 frames × ~50-70 KB each)
- **Issue:** 105 WebP frames = **~6.7 MB** loaded progressively. Initial 4 frames load immediately; rest load on scroll.
- **Impact:** Slow initial load on mobile/3G, high bandwidth cost, poor Core Web Vitals (LCP).
- **Fix Options:**
  - Convert to actual video (MP4/WebM) + `<video>` tag (90% size reduction)
  - Use `<canvas>` with video texture instead of image sequence
  - Implement IntersectionObserver to load only when near viewport
  - Add `loading="lazy"` equivalent for canvas frames

### 8. **No `prefers-reduced-motion` Support in `ScrollyCanvas.tsx`**
**File:** `src/components/ScrollyCanvas.tsx`
- **Issue:** The scroll-driven animation ignores `prefers-reduced-motion`. Users with vestibular disorders get forced animation.
- **Impact:** Accessibility violation (WCAG 2.3.3), potential motion sickness.
- **Fix:** Detect `prefers-reduced-motion` and show static frame or disable scroll animation.

### 9. **Memory Leak Risk in `ScrollyCanvas.tsx`**
**File:** `src/components/ScrollyCanvas.tsx` (lines 423-438, 483-532)
- **Issue:** 
  - `imagesRef.current` holds 105 `Image()` objects indefinitely
  - `requestFrame` creates new `onload`/`onerror` handlers without cleanup on rapid scroll
  - No `AbortController` or cancellation for in-flight image loads
- **Impact:** Memory grows with scroll; potential crashes on long sessions.
- **Fix:** 
  - Limit cached frames (LRU cache of ~10 frames)
  - Use `AbortController` for fetch-based loading
  - Clean up listeners in `useEffect` return

### 10. **Inconsistent Data Between `projects.ts` and `Projects.tsx`**
**Files:** `src/data/projects.ts` vs `src/components/Projects.tsx`
- **Issue:** Two separate project datasets exist:
  - `data/projects.ts`: 5 projects (GitHubMetrics, ResolveX, AI Carousel Extractor, Smart Water Quality Monitor, ML Prediction System)
  - `components/Projects.tsx`: 4 different projects (AI Analysis Platform, Website Cloner, Portfolio, Student Management)
- **Impact:** Confusion, maintenance nightmare, inconsistent portfolio.
- **Fix:** Consolidate to single source of truth. Use `data/projects.ts` as canonical.

### 11. **Duplicate Structured Data (JSON-LD)**
**Files:** `src/app/layout.tsx` (lines 230-270) & `src/app/page.tsx` (lines 17-49)
- **Issue:** `Person` schema.org data duplicated in layout AND page. Search engines may penalize or get confused.
- **Impact:** SEO dilution, invalid structured data.
- **Fix:** Keep only in `layout.tsx` (site-wide) OR `page.tsx` (page-specific), not both.

### 12. **`text-c` Class Used Without Definition in Some Files**
**File:** `src/components/BigTextReveal.tsx` (line 145) & `src/components/About.tsx` (line 51)
- **Issue:** `text-c` class applied but defined only in `globals.css` (line 44-46) as `color: red`. This is a **magic utility class** with unclear purpose.
- **Impact:** Confusing, non-semantic, hard to maintain.
- **Fix:** Replace with semantic class (e.g., `text-accent`) or Tailwind `text-red-500`.

---

## 🟡 MEDIUM PRIORITY ISSUES

### 13. **Package Name Mismatch**
**File:** `package.json` (line 2)
- **Issue:** `"name": "ezgif-split"` — clearly a leftover from a different project.
- **Impact:** Confusing in npm, package registries, error logs.
- **Fix:** Change to `"portfolio-akashd"` or similar.

### 14. **No Viewport Meta in Layout (Duplicate)**
**File:** `src/app/layout.tsx` (lines 217-222)
- **Issue:** `viewport` export exists but Next.js 14+ App Router handles this via metadata. The `viewport` export is correct but `themeColor: "#121212"` should match CSS variable.
- **Note:** Actually correct for App Router, but verify `themeColor` matches `--background`.

### 15. **Hardcoded Colors Instead of CSS Variables**
**Files:** Multiple components (`ScrollyCanvas.tsx`, `BigTextReveal.tsx`, `About.tsx`, `Projects.tsx`, `Footer.tsx`, `loader.tsx`, `PortfolioLoader.module.css`)
- **Issue:** Colors like `#121212`, `#161616`, `#0a0a0a`, `#09090b`, `white`, `black` hardcoded instead of using `--background`, `--foreground` CSS variables.
- **Impact:** Theming impossible, dark/light mode difficult, inconsistency.
- **Fix:** Use CSS variables or Tailwind config colors consistently.

### 16. **Loader Uses Different Background Color**
**Files:** `src/components/loader.tsx` + `PortfolioLoader.module.css` vs `layout.tsx`
- **Issue:** Loader uses `#09090b` (line 8 in CSS) while site uses `#121212` (`--background`).
- **Impact:** Visible flash/color mismatch during load.
- **Fix:** Use same CSS variable.

### 17. **Navigation Items Don't Match Page Sections**
**File:** `src/components/Navigation.tsx` (line 9)
- **Items:** `["Home", "Work", "About", "Contact"]`
- **Page Sections (page.tsx):** `home`, `about`, `work`, `contact` (Footer)
- **Issue:** "Home" links to `#home` (ScrollyCanvas) but no `#home` ID exists on a section — it's on a `div` inside the canvas wrapper. Smooth scroll may not work correctly.
- **Fix:** Ensure IDs match exactly: `<section id="home">`, `<section id="about">`, etc.

### 18. **Missing `alt` Text on Project Images**
**File:** `src/components/Projects.tsx` (line 231)
- **Issue:** `alt=""` on all project images — empty alt for content images is an accessibility violation.
- **Fix:** Use `alt={`${project.title} project preview`}` or descriptive text.

### 19. **No SEO Meta for Individual Projects**
**File:** `src/components/Projects.tsx`
- **Issue:** Projects have rich data but no structured data (JSON-LD) for `SoftwareApplication` or `CreativeWork`.
- **Impact:** Missed SEO opportunity for project discovery.
- **Fix:** Add JSON-LD per project or in a `ProjectSchema` component.

### 20. **Framer Motion `whileInView` Without `viewport` Margin Tuning**
**Files:** `Projects.tsx` (line 200), `About.tsx`, `Footer.tsx`
- **Issue:** `margin: "-80px"` (Projects) and `margin: "-100px"` (Footer) are magic numbers. May trigger too early/late on different screen sizes.
- **Fix:** Use relative margins or `rootMargin` based on element height.

---

## 🟢 LOW PRIORITY / IMPROVEMENTS

### 21. **Unused Data Exports**
**File:** `src/data/portfolio.ts`
- **Unused:** `navItems`, `stats`, `marqueeItems`, `philosophy`, `hackathon`, `openSource`
- **Impact:** Dead code, bundle size (minimal), confusion.
- **Fix:** Remove or use them.

### 22. **Inconsistent TypeScript Types**
**File:** `src/components/Projects.tsx` (line 13) vs `src/data/projects.ts` (line 2)
- **Issue:** Two different `Project` type definitions with different fields.
- **Fix:** Share single type from `data/projects.ts`.

### 23. **Magic Numbers in Animations**
**Files:** `ScrollyCanvas.tsx` (lines 57-73, 116, 130, 311), `BigTextReveal.tsx` (lines 26-68)
- **Issue:** Hardcoded animation keyframes (`[0, 0.65, 0.82, 1]`, `1.15` bgScale, etc.) with no comments explaining intent.
- **Fix:** Extract to named constants with comments.

### 24. **No Loading State for Project Images**
**File:** `src/components/Projects.tsx` (lines 227-247)
- **Issue:** `next/image` with `fill` shows nothing until loaded. No blur placeholder, skeleton, or loading indicator.
- **Fix:** Add `placeholder="blur"` + `blurDataURL` or skeleton UI.

### 25. **Tech Marquee Accessibility Issues**
**File:** `src/components/TechSkillMarquee.tsx` (lines 162-190)
- **Issues:**
  - `aria-hidden={copy === 1}` hides second copy but screen readers may still announce first
  - No `prefers-reduced-motion` pause (CSS handles but not JS)
  - `role="img"` on each item but no `aria-label` uniqueness for duplicates
- **Fix:** Improve ARIA, respect reduced motion in JS too.

### 26. **Footer Social Icons: Inconsistent SVG Structure**
**File:** `src/components/Footer.tsx` (lines 10-85)
- **Issue:** Each icon component has different SVG structure (some use `<g>`, some `<path>`, mixed fill/stroke). Hard to maintain/animate consistently.
- **Fix:** Normalize to consistent 24×24 viewBox, stroke-based icons.

### 27. **Lenis Smooth Scroll May Conflict with Framer Motion Scroll**
**File:** `src/components/SmoothScroll.tsx` + `ScrollyCanvas.tsx`
- **Issue:** Lenis controls scroll globally; Framer Motion's `useScroll` reads scroll position. Usually works but can cause jitter on mobile or with `scroll-behavior: smooth` in CSS (line 13 in globals.css).
- **Fix:** Remove `scroll-behavior: smooth` from CSS (line 13) since Lenis handles it.

### 28. **No Unit/Integration Tests**
**Project-wide**
- **Issue:** Zero test files. No Vitest, Jest, Playwright, or Cypress config.
- **Impact:** No regression safety, risky refactoring.
- **Fix:** Add Vitest + React Testing Library + Playwright for e2e.

### 29. **ESLint Config Minimal**
**File:** `package.json` (line 23)
- **Issue:** Only `eslint-config-next`. No TypeScript strictness rules, no accessibility plugin, no import sorting.
- **Fix:** Add `eslint-plugin-jsx-a11y`, `@typescript-eslint`, `eslint-plugin-import`.

### 30. **No CI/CD Pipeline**
**Project-wide**
- **Issue:** No GitHub Actions, GitLab CI, or similar for lint, typecheck, build, test.
- **Fix:** Add basic CI workflow.

---

## 🎨 DESIGN & UX IMPROVEMENTS

### 31. **Inconsistent Visual Hierarchy**
- **About section:** Uses massive `clamp(2rem, 9.5vw, 7rem)` headings
- **Projects section:** Uses `text-8xl` headings  
- **Footer:** Uses `text-9rem` headings
- **Issue:** No consistent type scale. Each section invents its own sizing.
- **Fix:** Define type scale in Tailwind config (`fontSize` theme) and reuse.

### 32. **Red Color (`text-c`) Used Arbitrarily**
- **Locations:** `BigTextReveal.tsx` ("THE"), `About.tsx` ("STUDENT.", "INTO REAL SOFTWARE.")
- **Issue:** Red accent appears randomly without design system justification.
- **Fix:** Define accent color in Tailwind config, use semantically.

### 33. **Project Cards: Too Much Visual Noise**
**File:** `src/components/Projects.tsx`
- **Issues:** 
  - Background image + dark overlay + gradient overlay + glass card + border + hover line
  - 6+ layers of visual effects on one card
- **Impact:** Cognitive load, reduced readability, performance cost.
- **Fix:** Simplify to 2-3 layers max.

### 34. **No Focus Visible Styles for Keyboard Navigation**
**Files:** All interactive components
- **Issue:** Custom buttons/links lack `:focus-visible` styles. Lenis + Framer Motion may interfere with focus management.
- **Fix:** Add global `:focus-visible` styles in CSS.

### 35. **Loader Animation Doesn't Match Brand**
**File:** `PortfolioLoader.module.css`
- **Issue:** Uses `Impact, Haettenschweiler, 'Arial Narrow Bold'` font (line 25) — completely different from Syne/Outfit. Purple progress bar (`#5805bc`) vs site's neutral theme.
- **Fix:** Use brand fonts/colors.

---

## 📦 PERFORMANCE OPTIMIZATIONS

### 36. **Bundle Size Analysis Needed**
- **Current deps:** `framer-motion` (heavy), `@studio-freight/react-lenis`, `next/font/google`
- **Recommendation:** Run `next build && npx @next/bundle-analyzer` to identify chunk sizes.

### 37. **Font Loading Strategy**
**File:** `src/app/layout.tsx` (lines 152-163)
- **Issue:** `display: "swap"` is good but no `preload` or `fallback` font specified. Syne has 4 weights (400, 600, 700, 800) — all download.
- **Fix:** Use `variable` fonts, subset weights, add `preload` in `head`.

### 38. **Canvas DPR Capped at 1.5 on Desktop**
**File:** `src/components/ScrollyCanvas.tsx` (line 128)
- **Issue:** `Math.min(window.devicePixelRatio || 1, 1.5)` caps at 1.5x. On 2x/3x displays (MacBook, phones), image quality suffers.
- **Fix:** Remove cap or make configurable; use `devicePixelRatio` directly.

### 39. **No Resource Hints for Critical Assets**
**File:** `src/app/layout.tsx`
- **Missing:** `<link rel="preload" as="image" href="/sequence/frame_000...">` for first frame, `preconnect` for font origins.

### 40. **Image Sequence Not Compressed Optimally**
**Location:** `public/sequence/`
- **Issue:** WebP at ~50-70 KB/frame suggests quality ~75-80. Could use WebP lossless or AVIF for smaller size.
- **Fix:** Re-encode with `cwebp -q 65` or use `sharp` pipeline.

---

## 🔧 DEVELOPER EXPERIENCE IMPROVEMENTS

### 41. **No TypeScript Path Aliases for Data**
- **Current:** `@/data/portfolio`, `@/components/...`
- **Issue:** Data imports use `@/data/` but components use `@/components/`. Consistent but could add `@/lib`, `@/hooks`, `@/types`.

### 42. **Component Props Not Typed with JSDoc**
- **Files:** All components
- **Issue:** No `@param` / `@returns` JSDoc for complex components (e.g., `ScrollyCanvas`, `Projects`).
- **Fix:** Add TypeDoc comments for public components.

### 43. **No Storybook / Component Playground**
- **Issue:** Hard to develop/test components in isolation (especially `ScrollyCanvas`, `TechSkillMarquee`).
- **Fix:** Add Storybook.

### 44. **Git Ignore Missing `.env*` Files**
**File:** `.gitignore`
- **Issue:** Should ignore `.env.local`, `.env.production.local`, etc.

---

## 📝 PRIORITIZED ACTION PLAN

| Priority | Task | Effort | Impact |
|----------|------|--------|--------|
| **P0** | Remove duplicate commented code in `layout.tsx` | 5 min | High (cleanup) |
| **P0** | Fix social links consistency (`social.ts` vs `Footer.tsx`) | 10 min | High (broken links) |
| **P0** | Add `next.config.mjs` image config | 10 min | High (production images) |
| **P0** | Consolidate project data (remove duplicate in `Projects.tsx`) | 30 min | High (data integrity) |
| **P0** | Remove duplicate JSON-LD structured data | 10 min | High (SEO) |
| **P1** | Convert frame sequence to video (MP4) | 2-4 hrs | Critical (perf) |
| **P1** | Add `prefers-reduced-motion` to `ScrollyCanvas` | 30 min | High (a11y) |
| **P1** | Fix memory leak in `ScrollyCanvas` image loading | 1-2 hrs | High (stability) |
| **P1** | Add error boundary for canvas | 30 min | High (resilience) |
| **P2** | Use CSS variables for all colors | 1-2 hrs | Medium (maintainability) |
| **P2** | Fix Navigation section IDs | 15 min | Medium (scroll UX) |
| **P2** | Add alt text to project images | 10 min | Medium (a11y) |
| **P2** | Add project JSON-LD structured data | 30 min | Medium (SEO) |
| **P3** | Add unit/e2e tests | 4-8 hrs | Medium (quality) |
| **P3** | Enhance ESLint config | 30 min | Low (code quality) |
| **P3** | Add CI/CD pipeline | 1-2 hrs | Low (workflow) |
| **P4** | Design system: type scale, color tokens | 2-4 hrs | Medium (design consistency) |
| **P4** | Simplify project card visual layers | 1-2 hrs | Medium (UX/perf) |
| **P4** | Add focus-visible styles | 30 min | Medium (a11y) |

---

## 📊 METRICS TO TRACK AFTER FIXES

| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | < 2.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TBT (Total Blocking Time) | < 200ms |
| Bundle Size (JS) | < 200 KB gzipped |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |

---

## 📁 FILES THAT NEED IMMEDIATE ATTENTION

1. `src/app/layout.tsx` — Remove dead code (lines 1-104)
2. `src/data/social.ts` — Fix placeholder URLs
3. `next.config.mjs` — Add image config
4. `src/components/Projects.tsx` — Use canonical project data
5. `src/app/page.tsx` — Remove duplicate JSON-LD
6. `src/components/ScrollyCanvas.tsx` — Video conversion, reduced motion, memory fixes
7. `src/components/Navigation.tsx` — Fix section IDs
8. `globals.css` — Remove `scroll-behavior: smooth`, add focus styles
9. `package.json` — Fix package name

---

*Generated by Code Review Analysis — 2026-12-03*