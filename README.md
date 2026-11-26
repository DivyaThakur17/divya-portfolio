# Divya Shahaji Thakur — Portfolio

A static, zero-dependency personal engineering portfolio and printable resume sheet built from semantic HTML, CSS, and vanilla JavaScript.

## Structure

- `index.html` — Main portfolio featuring selected engineering case studies (`Nexus Finance` and `Kumbh Medical System`) with inline system architecture diagrams, internship timeline, technical capabilities matrix, education, certifications, and direct contact.
- `resume.html` — Print-ready CV sheet styled for clean A4 PDF export (`Print / Save as PDF`).
- `css/styles.css` — Warm archival paper (`light`) and slate (`dark`) editorial design system.
- `js/data.js` — Central configuration for profile links, project repository URLs, and dossier details.
- `js/main.js` — Theme persistence, copy-to-clipboard, technical dossier modal, and email composer.
- `favicon.svg` — Typographic `DT` monogram favicon.

## Quick Customization

Open `js/data.js` and add your live URLs inside the `links` object:

```js
links: {
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
  nexusRepo: "https://github.com/your-username/nexus-finance",
  kumbhRepo: "https://github.com/your-username/kumbh-medical-system"
}
```

## Local Preview

Open `index.html` directly in a browser, or run a local static server with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
