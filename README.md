# candorukk.github.io

Personal portfolio website of **Semahattin Can Doruk**, Software Developer (mobile, web and industrial software).

**Live site:** [candoruk.net](https://candoruk.net/)

## Overview

A static portfolio served with GitHub Pages. The home page has the following sections:

- **Projects:** two projects and a link to `/projeler/`, where all projects are listed with category filters, screenshots (where a real one exists), my role, the tech stack, the current status and links; earlier projects are listed separately
- **Experience:** work history, including freelance work
- **Technical skills:** grouped into mobile, web, backend and industrial software / IoT
- **Education and languages**
- **Contact:** a contact form, plus Turkish and English CVs that can be viewed or downloaded

## Features

- Turkish / English content in the same HTML; the language follows the browser and can be switched (choice is remembered)
- Light and dark themes
- Responsive layout in plain CSS, no framework and no build step
- Contact form that submits through FormSubmit
- Privacy policy, terms of use and account deletion pages for my mobile apps (`privacy_policy.html`, `akilli-mutfak/`)

## Tech stack

- HTML, CSS, vanilla JavaScript
- Self-hosted Fraunces, Inter and JetBrains Mono (SIL Open Font License 1.1)
- GitHub Pages

## Structure

```text
index.html            # Home page (TR + EN)
projeler/index.html   # All projects with category filters (TR + EN)
assets/css/site.css   # Styles
assets/js/main.js     # Language, theme, menu, project filter, CV dialog, contact form
assets/img/projects/  # Project screenshots (WebP)
assets/img/og.png     # Social sharing image
assets/fonts/         # Web fonts (WOFF2) and their licences
assets/cv/            # CV PDFs (TR, EN)
privacy.html          # Privacy notice for this site (TR + EN)
privacy_policy.html   # Habitly Daily privacy policy
akilli-mutfak/        # Legal pages for the Akıllı Mutfak app
```

## Run locally

No build step is required. Serve the folder with any static file server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## License

[MIT](LICENSE)
