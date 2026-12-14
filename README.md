# Vishwas Patel — Portfolio

Personal portfolio site. Static, no build step: plain HTML + React (from a CDN), with Babel compiling the `.jsx` files in the browser.

## Files
- `index.html` — entry point; loads fonts, Tailwind and the scripts below
- `landing.jsx` — header and hero
- `content.jsx` — projects, how I work, about, experience, school & skills, contact, footer
- `match.jsx` — "Paste the job, get the match" tool for recruiters (runs fully in the browser)
- `motion.jsx` — scroll reveals, image wipes, parallax
- `img/` — painted landscape images

## Run locally
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages)
Repo → Settings → Pages → Source: `main` branch, `/ (root)`. The `.nojekyll` file makes GitHub serve every file as-is.
The site will be live at `https://vish2285.github.io/cyber_portfolio/`.
