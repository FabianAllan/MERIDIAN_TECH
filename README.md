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

## Sample data

Some case study figures are **sample placeholders**, not real results. They are marked with a visible "Sample" badge on the page and a `PLACEHOLDER` comment in the HTML. Before relying on the site, find them with:

```
grep -rn "PLACEHOLDER" --include=*.html .
```

Replace each figure with a real one and remove its badge and comment.

## Local development

No build step. Because pages use root paths and clean URLs (`/services/web-development`), preview with a server that handles them, for example:

```
npx vercel dev
```

Opening `index.html` directly from disk works for the homepage, but links between pages need a server.

## Content Security Policy

`vercel.json` only allows scripts from this site, styles from this site and Google Fonts, and form posts to Formspree. If you add a third-party script (analytics, chat widget, embeds), add its domain to the `Content-Security-Policy` header or it will be blocked.

## Contact

fabianallan@meridianconsult.tech
