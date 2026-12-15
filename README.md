# My Creative Space

A personal portfolio with a retro pixel-art aesthetic, built in **plain HTML, CSS and
JavaScript** — no framework, no build. The idea was to have a corner that looks like me
instead of one more generic portfolio template.

## What the site has

- **Light and dark themes**, with the choice saved in the browser
- **Two languages** (Portuguese and English), with the texts loaded from a JSON file
- **Dev log** that reads its entries from `data/logs.json` and builds the list on the page
- **Lo-fi music player** on the cozy corner page
- **Modals and interactions** for the project cards
- **Accessibility**: keyboard navigation and reduced-motion support

## Pages

| File | Content |
|---|---|
| `html/index.html` | site entry |
| `html/home.html` | home page with the introduction and highlights |
| `html/projects.html` | project list with cards and a detail modal |
| `html/cozy.html` | the lo-fi corner, with the music player |
| `html/blog.html` | dev log, loaded from `data/logs.json` |
| `html/about.html` | about me |
| `html/contact.html` | contact form |
| `data/lang.json` | texts in both languages |

## How to run

The site needs a local server: the JavaScript uses `fetch` to read `data/lang.json` and
`data/logs.json`, and the browser blocks that when the page is opened straight from disk
(`file://`).

```bash
git clone https://github.com/MariahBork/my_creative_space.git
cd my_creative_space
cd "My Web Page"
python3 -m http.server 8000
```

Then open `http://localhost:8000/html/index.html`.

There are no dependencies to install — everything is native HTML, CSS and JavaScript.

## Structure

```
My Web Page/
├── html/                  pages
├── css/
│   ├── base.css           reset and colour tokens
│   ├── layout.css         grid and structure
│   ├── themes.css         light and dark themes
│   ├── animations.css     transitions and effects
│   └── accessibility.css  accessibility preferences
├── js/
│   ├── theme.js           theme switching
│   ├── language.js        language switching
│   ├── devlogs.js         loads the dev log from JSON
│   ├── audio.js           music player
│   ├── interactions.js    modals and cards
│   ├── loader.js          initial loading
│   └── accessibility.js   keyboard navigation
├── data/
│   ├── lang.json          translations
│   └── logs.json          dev log entries
└── assets/
    └── music/             lo-fi track
```

## About the images

The project previews and the village illustration are **SVG placeholders** for now
(`assets/images/placeholder.svg` and the copies under `project-cards/`). They exist so the
page does not show a broken image icon, but they need to be replaced with the real artwork:
overwrite the files keeping the same name, or point the `src` in the HTML to the new file.

## Accessibility

- Every control is reachable by keyboard, with a visible focus ring
- `accessibility.js` respects `prefers-reduced-motion` and turns animations off when the
  system asks for it
- The themes keep enough contrast between text and background

## Next steps

- Replace the SVG placeholders with the real artwork
- Publish to GitHub Pages so the site is online
- Move the hard-coded texts out of the pages and into `lang.json`
- Test the navigation with a screen reader

## Tech

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

**Author:** Mariah Bork · Computer Science, Univali
