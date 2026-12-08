# Meridian Tech

Professional website for Meridian Tech, technology consulting for small businesses and startups in Nairobi and Kiambu, Kenya, and remotely.

**Live site:** https://meridianconsult.tech

## About

Meridian Tech provides practical technology consulting across four areas: web development, database systems, network infrastructure, and software/hardware solutions. This repository contains the marketing site: a homepage plus one page per service.

## Tech stack

- HTML5, CSS3 (custom properties, Flexbox, Grid), vanilla JavaScript
- No build tools or frameworks: plain static site
- Fonts: Space Grotesk (display), Inter (body) via Google Fonts
- Contact form powered by [Formspree](https://formspree.io), with a honeypot field for spam
- Deployed on [Vercel](https://vercel.com); `vercel.json` sets clean URLs and security headers

## Project structure

```
meridian-tech/
├── index.html                 Homepage
├── services/                  One page per service (served at /services/<name>)
├── 404.html                   Not-found page
├── css/styles.css
├── js/main.js                 Mobile nav, scroll reveal, active nav link
├── assets/images/             Logo, favicon set, og-image.png (social preview)
├── sitemap.xml, robots.txt
└── vercel.json                Clean URLs, security and cache headers
```

## Portfolio content

Case studies describe real projects only. Screenshots live in `assets/images/work/` as WebP and must show demo data, never real client or personal data. If a figure is ever added as a placeholder, give it the `sample-badge` class and a `PLACEHOLDER` comment so `grep -rn PLACEHOLDER --include=*.html .` finds it.

## Local development

No build step. Because pages use root paths and clean URLs (`/services/web-development`), preview with a server that handles them, for example:

```
npx vercel dev
```

Opening `index.html` directly from disk works for the homepage, but links between pages need a server.

## Content Security Policy

`vercel.json` only allows scripts from this site and Google Tag Manager, styles from this site and Google Fonts, analytics requests to Google Analytics, and form posts to Formspree. The GTM loader lives in `js/gtm.js` because inline scripts are blocked.

Google Analytics 4 (`G-TDL1T6ZXCE`) is installed directly by `js/analytics.js`. Do not also add a Google tag for that ID inside the GTM container, or page views will be counted twice. Use GTM for any other tags.

GTM tags of type "Custom HTML" inject inline scripts and will be blocked; use Google's built-in tag templates (such as the Google tag for GA4) instead. If you add a third-party script (analytics, chat widget, embeds), add its domain to the `Content-Security-Policy` header or it will be blocked.

## Contact

fabianallan@meridianconsult.tech
