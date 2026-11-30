# Aakash Samai — Developer Portfolio

A dynamic, responsive developer portfolio built with vanilla HTML5, modern CSS3, and ES6+ JavaScript, tailored for **AI & Backend Engineering**.

## Features

- **Dynamic Content Engine (`js/data.js`)**: Update personal info, education, skills, strengths, projects, and achievements in one place.
- **Smooth Transitions & Animations**:
  - Interactive neural mesh `<canvas>` background reacting smoothly to cursor movement
  - Circular **View Transitions API** dark/light theme switcher (with CSS fallback)
  - Scroll progress bar, active nav scroll-spy, staggered scroll-reveal animations, and animated metric counters
  - Interactive hero terminal (`whoami.json`, `stack.yaml`, `hackathon.log`)
  - Filterable Skills & Projects grids with animated progress bars
  - Accessible native `<dialog>` project architecture modal with `@starting-style` transitions
  - Respects `prefers-reduced-motion`

## Run Locally

Since it has zero build dependencies, you can open `index.html` directly or serve it with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep Framework Preset as **Other** (zero build command needed, root directory `./`) and click **Deploy**.

