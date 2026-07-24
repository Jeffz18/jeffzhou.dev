# Jeff (Jianhui) Zhou — Personal Branding Site

A personal-branding website for **Jeff (Jianhui) Zhou**, Enterprise Data, Analytics & AI Transformation Leader. Showcases scope, impact, and leadership, and links to a public résumé.

## Project structure

```
.
├─ index.html          # the personal branding site (entry point)
├─ assets/
│  ├─ styles.css        # design system + all section styling
│  ├─ script.js         # vanilla JS interactions
│  ├─ favicon.svg       # monogram favicon
│  └─ headshot.jpg      # professional headshot (add your own — see assets/README.md)
├─ resume/              # résumé documents (kept separate from the site source)
│  ├─ resume.md
│  └─ resume_jianhui_zhou.html
├─ README.md
└─ .gitignore
```

The site source (`index.html` + `assets/`) is intentionally kept **separate** from the résumé documents in `resume/`.

## Local preview

The site is a static, no-build project. Open it with any static server from the repo root:

```powershell
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>. (Opening `index.html` directly via `file://` also works, though a local server better mirrors GitHub Pages.)

## Deploy (GitHub Pages)

1. Push this repository to GitHub.
2. **Settings → Pages → Build and deployment**: Source = **Deploy from a branch**, Branch = `master`, Folder = **`/ (root)`**.
3. Your site will be published at `https://<username>.github.io/<repo>/`.

The **"View Résumé"** link points to `./resume/resume_jianhui_zhou.html`, which is published alongside the site.

## Content & accuracy

All content is adapted from `resume/resume.md`. Metrics and claims are factual and cross-checked against the résumé — no fabricated testimonials or numbers. The public résumé omits personal contact details (email/phone); LinkedIn is the sole contact channel.
