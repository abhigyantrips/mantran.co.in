# Mantran Counseling Services — Component & Layout Redesign Plan

> **Context:** Dependencies, Next.js 16, React 19, Tailwind CSS v4, ESLint CLI, and the Radix UI → Base UI (`@base-ui/react`) migration are complete. This plan covers the visual, structural, and UX improvements to execute next.

## Design Direction

Mantran is a clinical psychology and career counseling practice led by **Capt. Pratiksha Tripathi (Retd.)** (RCI-certified). The site should feel **calm, grounded, editorial, and high-trust**:

- **No auto-advancing content timers** outside subtle ambient imagery (remove timers from Services and Gallery).
- **Cohesive palette** anchored on the brand forest green (`--primary: oklch(0.4 0.15 155)`) with warm neutral surfaces and soft sage/emerald tints — replace clashing rainbow accents and yellow progress bars.
- **Scannable on mobile and desktop** without hidden scrollboxes, JS pixel-math carousels, or modal-gated basics.
- **Base UI primitives** (`@base-ui/react`) for interactive patterns (`Tabs`, `Dialog`, `Accordion`, `Tooltip`).

---

## Phase 1: Foundation Fixes (Typography, Header, Routing, Visual Bugs)

### 1.1 Fix `STIX_Two_Text` Serif Font Loading
- **Problem:** `src/lib/fonts.ts` loads `STIX_Two_Text` into `--font-serif` (only `weight: '400'`), but `src/styles/globals.css` never maps `--font-serif: var(--font-serif);` in `@theme inline`. Every `font-serif` heading currently falls back to system Georgia/Times and faux-bolds.
- **Changes:**
  - In `src/lib/fonts.ts`, load weights `['400', '600', '700']` for `STIX_Two_Text` (and `'300' | '400' | '700'` for `Lato` if needed).
  - In `src/styles/globals.css`, add `--font-serif: var(--font-serif);` inside `@theme inline`.

### 1.2 Consolidate `HomeHeader` & `SiteHeader`
- **Problem:** `src/components/home-header.tsx` and `src/components/site-header.tsx` duplicate the contact bar and nav markup and use three inconsistent greens (`bg-primary`, `bg-green-600`, `bg-green-700`).
- **Changes:**
  - Merge into a single responsive header that sits transparently over the hero at scroll `y = 0` and transitions to a solid surface on scroll.
  - Standardize CTA and top bar accents on design tokens (`bg-primary` / `hover:bg-primary/90`).
  - Keep the RCI credential logo + Base UI `Tooltip` cleanly integrated.

### 1.3 Resolve Dead Navigation & CTA Routes
- **Problem:** `src/app/` only has `page.tsx`, yet links in `src/config/site.ts`, `src/config/home.ts`, and `src/config/services.ts` point to `/about`, `/services`, `/services/workshops`, and `/contact` (all 404).
- **Decision needed before coding:**
  - **Option A (Single-page site):** Add section IDs (`#about`, `#services`, `#testimonials`, `#gallery`, `#contact`), enable `scroll-smooth` on `<html>` (with `scroll-mt-24` on sections for the fixed header), and point internal links to anchors or WhatsApp.
  - **Option B (Multi-page site):** Create dedicated App Router pages for `/about`, `/services`, `/services/workshops`, and `/contact`.

### 1.4 Clean Up Minor Visual Bugs
- **`src/components/sections/about.tsx`:** Decorative corner circles (`-right-6 -bottom-6`, `-top-6 -left-6`) sit inside an `overflow-hidden` wrapper and are clipped out of view. Move them outside the `overflow-hidden` image container (or remove them for a cleaner editorial frame).

---

## Phase 2: Services Section Redesign

**Files:** `src/components/sections/services.tsx`, `src/config/services.ts`

### Current Issues
- Auto-advances every 5 seconds with a progress bar and auto-scrolls the left list — feels hurried and switches content while users are reading.
- Desktop hides half of the 8 services inside a fixed-height `overflow-y-auto` container with `scrollbar-hide`.
- Mobile (`lg:hidden`) renders only the active service with **no controls, tabs, or list** (40 seconds of passive waiting to see all 8 services).
- `className={`h-5 w-5 text-${service.themeColor}`}` produces invalid Tailwind classes (`text-#3B82F6`), so icons are uncolored.
- 8 saturated rainbow `themeColor` hex values clash with the calm green brand palette.
- Reuses the 3 hero `/backgrounds/*.jpg` images across all 8 services.

### Recommended Layout: Categorized Bento / Editorial Card Grid
1. **Category Filter (Base UI `Tabs`):**
   - `All`
   - `Individual & Emotional Care`: Individual Therapy, Anxiety Management, Stress Management
   - `Relationships & Groups`: Couples Counseling, Family Therapy, Group Therapy
   - `Career & Organizations`: Career Counseling (EduMilestones), Workshops & Seminars
2. **Grid Layout:**
   - Responsive `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (or 4-column asymmetric bento where flagship services like *Individual Therapy* and *Career Counseling* span 2 columns on desktop).
   - Remove per-service recycled background photos; let typography, whitespace, and subtle borders do the work.
   - Replace rainbow hex colors with cohesive primary/sage icon badges (`bg-primary/10 text-primary`) and optional subtle category badges.
3. **Details & Action:**
   - Each card shows icon, title, concise description, and a clear action link (or opens a Base UI `Dialog` with the full description + direct WhatsApp / consultation CTA).
   - External actions (like *Explore EduMilestones*) clearly indicate external links with an `ArrowUpRight` icon.

### Alternative Option
If a two-column single-focus showcase is preferred: keep a **static** (no timer, no internal scrollbox) vertical Base UI `Tabs` list on desktop paired with a sticky detail card, and render a Base UI `Accordion` on `< lg` screens.

---

## Phase 3: Gallery Section Redesign

**Files:** `src/components/sections/gallery.tsx`, `src/config/gallery.ts`

### Current Issues
- `ref={emblaRef}` is only attached to the `lg:hidden` mobile thumbnail strip; desktop thumbnail clicks and autoplay call Embla methods on a hidden DOM node, while the main image isn't swipeable on mobile.
- Adds a third auto-advancing timer + clashing yellow progress bar (`bg-yellow-500`).
- Only 2 real practice/outreach photos exist (`/gallery/1.jpg` *Project Flower / AWWA*, `/gallery/2.jpg` *Corporate Wellness*); the other 3 duplicate `/backgrounds/1-3.jpg` already used in Hero and Services.

### Recommended Layout: Editorial Bento Mosaic + Base UI Lightbox
1. **Asymmetric Photo Grid:**
   - Desktop: feature mosaic where real outreach photos (*Project Flower / AWWA*, *Corporate Wellness*) get prominent tiles (e.g., `col-span-2 row-span-2` lead tile + supporting tiles in a balanced 3- or 4-column grid).
   - Mobile: clean 1- or 2-column stacked cards with crisp `aspect-[4/3]` framing.
   - Keep captions clean and readable (subtle tag + title at bottom or beneath each photo, avoiding heavy text walls overlaid on faces).
2. **Interactive Lightbox (Base UI `Dialog`):**
   - Clicking any photo opens a centered Base UI `Dialog` lightbox displaying the full image, title, full story/description, image counter (`2 / 5`), and Previous/Next buttons + `ArrowLeft`/`ArrowRight` keyboard navigation.
3. **Dependency Cleanup:**
   - Once Gallery no longer relies on Embla, remove `embla-carousel-react` from `package.json`.

### Alternative Option
If the gallery is expected to grow to 10+ workshop/event photos: build a **native CSS scroll-snap filmstrip** (`overflow-x-auto snap-x snap-mandatory`) with `aspect-[4/3]` cards, captions below each photo, prev/next scroll buttons, and lightbox on click (still zero carousel dependencies).

---

## Phase 4: Social Proof (Partner Logos & Testimonials)

### 4.1 Surface Unused Organization / Partner Logos
- **Assets already present:** `siteConfig.logos` in `src/config/site.ts` (Tech Mahindra, Reliance Foundation, Brooke India, Embassy of Finland, AWWA) plus `public/companies/Indian_Army.svg`.
- **Implementation:**
  - Create `src/components/sections/trusted-by.tsx` and place it right below `HeroSection` or `AboutSection`.
  - Render a calm, monochrome/muted logo strip (`grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition`) with a subtle eyebrow label like *"Organizations & Communities We've Worked With"*.

### 4.2 Redesign Testimonials Section
**Files:** `src/components/sections/testimonials.tsx`, `src/config/testimonials.ts`

- **Current Issues:**
  - Duplicates the 5 testimonials 3× (`createDuplicates`) and mutates `tempId: Math.random()` to drive a rotated JS-calculated stacked card deck.
  - Truncates quotes to 4 lines and forces a modal click to read full text; lacks keyboard navigation and clips awkwardly on narrow viewports.
- **Changes:**
  - Remove `createDuplicates` in `src/config/testimonials.ts` — keep the 5 real testimonials.
  - Replace the tilted stack with a calm **editorial quote grid** (e.g., 1 featured highlight quote spanning 2 columns or full width + 2–3 supporting cards below, or a 3-column responsive grid / scroll-snap row on mobile).
  - Show enough of the quote inline to be meaningful, with a clean "Read full story" trigger opening the Base UI `Dialog` for longer stories.

---

## Phase 5: Footer & Polish

- **Add `SiteFooter` (`src/components/site-footer.tsx`):**
  - Place below `ContactCTASection` (or split `ContactCTASection` into a focused CTA band + structured `<footer>` landmark).
  - Include Mantran logo, RCI certification note, Delhi NCR location, quick navigation links, direct phone/email/WhatsApp, social links, and copyright notice.
- **Accessibility & Motion Polish:**
  - Respect `prefers-reduced-motion` in `HeroSection` image rotation, `useCounter` in `MetricsBar`, and hover transitions.
  - Verify heading hierarchy (`h1` only in Hero, `h2` per section, `h3` per card) and keyboard focus rings across all interactive Base UI components.

---

## Verification Checklist (for Implementation Thread)

- [ ] `pnpm exec tsc --noEmit` passes with 0 errors
- [ ] `pnpm lint` passes with 0 errors/warnings
- [ ] `pnpm build` (static export to `out/`) succeeds cleanly
- [ ] Verify desktop (`1280px+`), tablet (`768px`), and mobile (`390px`) layouts across all sections
- [ ] Test keyboard navigation (`Tab`, `Enter`, `Escape`, arrow keys) for Base UI `Tabs`, `Dialog` lightbox/testimonial modal, `Sheet` mobile nav, and `Tooltip`
