# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static website for Dr. Tani, a holistic health practitioner. Uses Bootstrap 5.3.8 (local files) with custom CSS overrides. No build tools, no package manager.

## Development

No build step required. Serve the files with any static file server:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Open `index.html` directly in a browser for quick previews, but a local server is needed for proper CSP header behavior.

## Architecture

**Pages:** 6 HTML files at root level — `index.html`, `services.html`, `about.html`, `blog.html`, `testimonials.html`, `contact.html`. All share the same Bootstrap navbar and footer structure.

**Styles:** `css/bootstrap.min.css` (Bootstrap 5.3.8, loaded first) + `css/style.css` (custom overrides, loaded second). The custom stylesheet uses CSS custom properties (`:root` variables) for the design system and overrides Bootstrap defaults for brand colors, typography, and components.

**Scripts:** `js/bootstrap.bundle.min.js` (Bootstrap 5.3.8 with Popper) + `js/main.js` (custom). Custom JS handles active link highlighting, service card collapse text toggling, contact form validation, and smooth scrolling. Bootstrap JS handles navbar collapse and service detail expand/collapse.

**Images:** `images/` directory contains SVGs and one JPG. Blog icons follow `blog-{topic}.svg` naming.

## Key Design Decisions

- **Bootstrap 5.3.8 (local):** CSS and JS files are served locally from `css/` and `js/` directories — no CDN. This avoids CSP changes since all pages restrict resources to `'self'`.
- **Security-first:** Every page has a Content Security Policy meta tag. The contact page has a relaxed CSP to allow Formspree and Google Maps. DOM manipulation uses `textContent` exclusively (never `innerHTML` with user data).
- **Contact form** uses Formspree (`https://formspree.io/f/YOUR_FORM_ID` — needs real form ID). Includes a honeypot field (`name="website"`, hidden via CSS) for spam prevention, plus client-side validation using Bootstrap's `.is-invalid`/`.invalid-feedback` classes before async fetch submission.
- **Bootstrap overrides:** Brand colors are applied via `--bs-btn-bg` and similar Bootstrap CSS variables in `style.css`. The navbar uses Bootstrap's collapse component; buttons use Bootstrap's `.btn-primary` with color overrides; the grid uses Bootstrap's `.row`/`.col-*` system.

## CSS Design Tokens

| Token | Value | Purpose |
|-------|-------|---------|
| `--color-primary` | `#2d6a4f` | Forest green — main brand color |
| `--color-accent` | `#b7943e` | Warm gold — CTAs and highlights |
| `--color-bg` | `#fafaf5` | Off-white background |
| `--color-text` | `#2c2c2c` | Near-black body text |

## Bootstrap Grid Mapping

- 3-column layouts: `.row.g-4` > `.col-md-6.col-lg-4` (1 col mobile, 2 tablet, 3 desktop)
- 2-column layouts: `.row.g-4` > `.col-md-6` (1 col mobile, 2 tablet+)
- Footer: `.row` > `.col-md-6.col-lg-3` (4 columns on desktop)

## Conventions

- All pages must include CSP, X-Content-Type-Options, and Referrer-Policy meta tags in `<head>`
- Bootstrap CSS must be linked **before** `style.css`; Bootstrap JS must be loaded **before** `main.js`
- Navbar uses Bootstrap's `navbar-expand-md` with `data-bs-toggle="collapse"` — no custom JS for mobile nav
- Service card expand/collapse uses Bootstrap Collapse with unique IDs (`#serviceKinesiology`, etc.)
- Form validation uses Bootstrap's `.is-invalid` class on inputs and `.invalid-feedback` for error messages
- Semantic HTML5 elements (`<nav>`, `<main>`, `<article>`, `<footer>`) — maintain proper heading hierarchy
- When adding new pages, replicate the head security headers, navbar, footer, and Bootstrap references from existing pages
