# Below the Surface 🌊

A beautifully crafted travel guide to the five most extraordinary scuba diving destinations on the planet. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools, just pure web craft.

## About

**Below the Surface** is an editorial-style travel guide showcasing five world-class dive destinations:

1. **Raja Ampat** (Indonesia) — The richest reef on earth
2. **The Galápagos** (Ecuador) — Where the big animals live
3. **The Great Blue Hole** (Belize) — A perfect circle in the sea
4. **The Maldives** (Indian Ocean) — Twenty-six atolls of drift and abundance
5. **The Socorro Islands** (Mexico) — Giant manta country

Each destination includes detailed descriptions, dive statistics (visibility, best season, skill level), and stunning photography.

## Features

✨ **Smooth Scroll Interactions** — Sections fade in as they come into view using Intersection Observer

🎯 **Smart Navigation** — Header hides when scrolling down, reveals when scrolling up for better readability

📱 **Fully Responsive** — Adapts seamlessly from mobile (480px) to desktop and beyond

🖼️ **Graceful Image Loading** — Images fade in after loading; missing files don't break the layout

🎨 **Editorial Design System** — Custom CSS properties for consistent typography, spacing, and color

⚡ **No Dependencies** — Pure vanilla JavaScript, no libraries or frameworks needed

## Getting Started

### Option 1: Open Directly (Simplest)
Simply open `index.html` in your browser. The site works with the `file://` protocol.

### Option 2: Local Development Server
For live-reload during development:

```bash
# Using Python 3
python -m http.server 8000

# Or Node (if you have http-server installed)
npx http-server
```

Then visit `http://localhost:8000`

## Project Structure

```
├── index.html          # Page structure and content
├── styles.css          # All styling and design tokens
├── app.js              # Vanilla JavaScript interactions
├── *.webp              # Optimized WebP images
└── CLAUDE.md           # Development guide for Claude Code
```

## Design & Architecture

### Design Tokens (CSS Custom Properties)
- **Color Palette**: Sand (background), ink (text), coral (accent), teal (secondary)
- **Typography**: Fraunces (display serif), Manrope (sans-serif body), JetBrains Mono (code)
- **Responsive Spacing**: Uses CSS `clamp()` for fluid scaling across all screen sizes

### JavaScript Patterns

**Reveal Animations**: Elements with the `.reveal` class fade in when they scroll into view.

**Smart Navigation**: Navigation bar hides during downward scrolling and reappears when scrolling up, using `requestAnimationFrame` for performance.

**Smooth Scrolling**: Anchor links scroll smoothly to sections with automatic offset adjustment for the fixed navbar.

**Image Loading**: Images fade in after loading; error handling preserves visual hierarchy if an image fails to load.

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

Graceful degradation for older browsers that lack IntersectionObserver support.

## Customization

### Change the Color Palette
Edit CSS custom properties in `styles.css` (lines 7–27):
```css
:root {
  --sand: #efe7d3;
  --coral: #d35b3a;
  /* ... etc ... */
}
```

### Add a New Dive Destination
1. Copy a `.location` article block in `index.html`
2. Update the section `id`, location number, and content
3. Add a navigation link in the `<nav>` section

### Adjust Responsive Breakpoints
Modify media queries at the bottom of `styles.css` or tune `clamp()` values for individual properties.

## License

Free to use and modify for personal and commercial projects. Created as a demonstration of modern web design and vanilla JavaScript best practices.

## Contributing

This is a demonstration project. Feel free to fork, modify, and learn from the code. Contributions that improve accessibility, performance, or design are welcome.

---

Built with care. Designed for the curious. Made to inspire wanderlust. 🏝️
