# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Below the Surface** is a travel guide website showcasing five world-class scuba diving destinations. It's built with vanilla HTML, CSS, and JavaScript — no build tools, no framework dependencies. The site features an editorial/magazine aesthetic with smooth scroll interactions, reveal animations, and a responsive design that works seamlessly on mobile and desktop.

## Tech Stack

- **HTML**: Semantic markup with no templating
- **CSS**: Custom properties (design tokens), responsive grid/flex layouts, no CSS framework
- **JavaScript**: Vanilla ES6+ with no external libraries
- **Images**: WebP format for optimal performance
- **No build process**: Open `index.html` directly in a browser

## Architecture & Key Features

### 1. **Design System**
All design tokens are defined in CSS custom properties (`:root` in `styles.css`):
- **Palette**: Sand (background), ink (text), coral (accent), teal (secondary)
- **Typography**: Fraunces (display), Manrope (body), JetBrains Mono (mono)
- **Spacing**: Responsive gutters and section padding using `clamp()` for fluid scaling

The design uses an editorial magazine aesthetic with subtle paper texture gradients.

### 2. **JavaScript Interactions** (`app.js`)

The site uses four key vanilla JS patterns:

- **Reveal-on-scroll** (IntersectionObserver): Elements with class `.reveal` fade in when they scroll into view (threshold 12%, rootMargin offset). Observers unobserve after first intersection to avoid repeated animations.
- **Smart nav behavior**: Navigation hides when scrolling down, shows when scrolling up, using `requestAnimationFrame` for performant scroll event handling.
- **Smooth scroll**: Anchor links (#location-ids) smoothly scroll to target sections with offset adjustment for fixed nav height.
- **Image fade-in**: Images fade in after loading, with error handling that keeps gradient placeholders visible if an image fails.

### 3. **Responsive Design**
- Mobile breakpoints: 820px (tablet) and 480px (phone)
- Responsive typography with `clamp()` scales with viewport
- Grid layout switches from 2-column to 1-column below 820px
- Nav brand text hides on tablets; layout reflows gracefully

### 4. **Content Structure**
HTML is organized in semantic sections:
- **nav**: Fixed header with brand and numbered section links
- **hero**: Full-viewport hero with background image, meta, title, and CTA
- **intro**: Dropcap intro section with editorial voice
- **article.location**: Repeating sections for each dive destination (5 total)
- **footer**: Dark footer with branding and meta

Each location has:
- Large italic number
- 2-column grid (image + content)
- Country/region label, destination name, tagline
- Detailed description with `<em>` italics for key terms
- Stats grid (visibility, season, skill level, highlight)

## Development

### Opening the Site
Simply open `index.html` in a browser. No local server needed — the site works with file:// protocol.

For live-reload during development, use any local server:
```bash
# Using Python 3
python -m http.server 8000

# Or Node http-server
npx http-server
```

Then visit `http://localhost:8000` and edit files; browser refresh shows changes immediately.

### Making Changes

**CSS**: All styles live in `styles.css`. Design tokens at the top make global changes easy. The reveal animations and nav transitions are defined here.

**HTML**: Structure is in `index.html`. Keep semantic HTML and BEM-style class naming (e.g., `.location__image`, `.nav__links`). Add new location articles following the existing pattern.

**JavaScript**: Logic is in `app.js` (one file). Add new interactions following the same patterns:
- Use IntersectionObserver for scroll-triggered behavior
- Use `requestAnimationFrame` for scroll listeners
- Test that interactions work at mobile breakpoints

### Images
Images are `.webp` format (smaller, faster). Place new images in the root and reference them in HTML. Fallback placeholders are CSS gradients, so missing images won't break layout.

## Common Tasks

**Change the color palette**: Edit CSS custom properties in `:root` (line 7–27 of `styles.css`).

**Add a new dive destination**: Copy the entire `.location` article block in `index.html`, update the `id`, heading, description, and stats. Add a nav link with the new section number.

**Adjust spacing or sizing**: Modify `--gutter` and `--section-pad` custom properties, or the `clamp()` values in individual rules for fine-tuning.

**Modify scroll behavior**: The IntersectionObserver threshold (0.12) and rootMargin can be tuned in `app.js:24–26`. Lower threshold = triggers earlier; adjust rootMargin to fine-tune offset.

**Fix image loading**: Check the `<img>` tag's `src` path and ensure the image file exists. The error handler in `app.js` prevents opacity-lock even if the file is missing.

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). IntersectionObserver falls back to showing all content immediately on older browsers. CSS custom properties and `clamp()` require modern CSS support.

## Notes for Future Work

- The site is intentionally dependency-free; keep it that way unless complexity truly warrants a build step.
- Animations use CSS transitions and `requestAnimationFrame` — no animation libraries.
- All JavaScript is wrapped in an IIFE to avoid global scope pollution.
- No linting or tests exist; code is checked manually and should follow the patterns already established (semantic HTML, BEM classes, vanilla JS with common event patterns).
