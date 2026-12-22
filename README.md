# candorukk.github.io

Personal portfolio website of **Semahattin Can Doruk**, Software Developer (mobile, web and industrial software).

**Live site:** [candorukk.github.io](https://candorukk.github.io/)

## Overview

A single-page, static portfolio served with GitHub Pages. It has the following sections:

- **Background:** a short introduction
- **Skills:** technologies grouped by area
- **Projects:** selected projects with links to repositories, live websites and Google Play
- **Experience:** work history and education
- **Contact:** a contact form and downloadable CVs (English and Turkish)

## Features

- English / Turkish language switch (`assets/js/i18n.js`)
- Responsive layout built with Tailwind CSS (via CDN)
- Contact form that submits through FormSubmit
- Downloadable CVs in `assets/cv/`
- Privacy policy, terms of use and account deletion pages for my mobile apps (`privacy_policy.html`, `akilli-mutfak/`)

## Tech stack

- HTML, Tailwind CSS, vanilla JavaScript
- Google Fonts (Fraunces, Inter, JetBrains Mono) and Material Symbols
- GitHub Pages (no build step)

## Structure

```text
index.html          # Current portfolio (single page)
assets/js/i18n.js   # EN / TR translations
assets/img/         # Hero and project images
assets/cv/          # CV PDFs
v1/, v2/            # Earlier versions of the portfolio
privacy_policy.html # Habitly Daily privacy policy
akilli-mutfak/      # Legal pages for the Akıllı Mutfak app
```

Other top-level folders hold standalone pages served from the same GitHub Pages domain.

## Run locally

No build step is required. Serve the folder with any static file server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## License

[MIT](LICENSE)
