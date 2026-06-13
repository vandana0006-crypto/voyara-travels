# Voyara Travels — Static Website

Production-ready multi-page travel agency website.

## Structure
```
voyara-travels/
├── index.html              Home
├── pages/
│   ├── destinations.html
│   ├── packages.html
│   ├── about.html
│   └── contact.html
├── css/style.css           All styles (design tokens, components, responsive)
├── js/main.js              Nav, filters, animations, forms
└── assets/                 (drop your own images here if replacing Unsplash URLs)
```

## How to use
1. Open `index.html` in any browser, or
2. Host the entire folder on any static host (Netlify, Vercel, GitHub Pages, Hostinger, cPanel, S3).

## Customize
- **Colors**: Edit `--orange`, `--teal` and friends at the top of `css/style.css`.
- **Fonts**: Change Google Fonts `<link>` in each HTML `<head>` and `font-family` in CSS.
- **Images**: Replace Unsplash URLs with your own (drop files in `assets/` and link `assets/your-image.jpg`).
- **Content**: All copy is plain HTML — edit directly.

## Stack
Pure HTML5 + CSS3 + vanilla JavaScript. No build step, no dependencies.
