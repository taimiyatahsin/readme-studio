# README Studio

![README Studio preview](preview.svg)

Create a clean GitHub profile README in minutes. Fill in a short form, watch the preview update live, then copy or download the markdown and paste it into the `README.md` of the repository named after your GitHub username.

Built with plain HTML, CSS and JavaScript. No frameworks, no build step, and nothing you type leaves your browser.

## Features

- **Four templates** — Minimal, Cute Pastel, Dark and Developer
- **Live preview** — see the rendered README as you type, plus a raw markdown view
- **About section** — name, tagline, introduction, location, current learning and current work
- **Skill chips** — pick from common skills or add your own
- **Projects** — showcase up to three projects with links and descriptions
- **Connect section** — GitHub, LinkedIn, portfolio, email, X and Instagram
- **Optional cards** — GitHub stats, top languages and a visitor badge, off by default
- **One-tap export** — copy the markdown or download `README.md`
- **Sample data and reset** — start from an example or clear everything
- **Autosave** — your draft is kept in `localStorage` between visits
- **Responsive and keyboard accessible** — works on phone and desktop, and offline from `file://`

## Run it

Open `index.html` in any browser, or serve the folder with any static host such as GitHub Pages:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
readme-studio/
├── index.html   # page structure and form
├── style.css    # minimal white and soft pink design
├── script.js    # markdown generation, preview and export
├── preview.svg  # preview banner used in this README
└── README.md    # this file
```

## Author

Taimiya Tahsin — [GitHub](https://github.com/taimiyatahsin)

If this helped you, a star helps other people find it. ⭐
