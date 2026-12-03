# Ajeet Kumar — Portfolio

Static multi-page portfolio (HTML, CSS, vanilla JavaScript). No build step.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Folder structure

Every image, video and document lives in **one master folder, `assets/`**, organised by
type of work and then by project. The asset folders mirror the page URLs, so a page and its
images are always easy to find.

```
assets/
├── css/                    stylesheets (enhance.css = newest components, loaded last)
├── js/                     site.js (home/about/work/contact + Yoda & Nama pages), shell.js (header/footer)
├── docs/
│   └── Ajeet-Kumar-Resume.pdf      ← replace this file to update the résumé everywhere
├── site/                   favicon.svg, og-image.jpg (link-preview image)
└── work/
    ├── uiux/               one folder per case study  →  /projects/<name>/
    │   ├── yoda/           thumbnail, banner, app-screens, wireframe, screens/
    │   ├── nama-services/  thumbnail, banner, screens/          (page: /projects/medc/)
    │   ├── colina-portal/  thumbnail, banner, screens/          (page: /projects/colina/)
    │   ├── ahi/            thumbnail, banner, screens/
    │   ├── bambucorn/      thumbnail, banner, screens/
    │   └── bfc/            thumbnail  (+ bfc-walkthrough.mp4 when available)
    ├── website/            damco/ achieva/ cab/ colina/ esprinto/   →  /work/website/<name>/
    ├── social/
    │   ├── posts/          post-01 … post-30
    │   └── carousels/      carousel-01 … carousel-09 (PDF/JPG originals + slide JPGs)
    ├── video/              video-01 … video-04 (.mp4 + .jpg poster)
    ├── print/              brochure-1 … brochure-5
    ├── event/              event-1 … event-6
    └── media-manifest.json original file names → repository paths, sizes, checksums
```

### Naming rules

* lower-case, words separated by hyphens, no spaces (`policy-detail-page-life.png`)
* each project folder has a `thumbnail` (16:10 card image) and, where relevant, a `banner`
* individual interface screens go in that project's `screens/` folder

### Common updates

| To update… | Edit |
|---|---|
| Résumé | replace `assets/docs/Ajeet-Kumar-Resume.pdf` (keep the name) |
| Home / About / Work / Contact text | `assets/js/site.js` (`CASES`, `CATEGORIES`, `home()`, `about()` …) |
| Header, footer, email, LinkedIn | `assets/js/shell.js` and `PROFILE` in `site.js` |
| A case study | `projects/<name>/index.html` |
| BFC walkthrough video | add `assets/work/uiux/bfc/bfc-walkthrough.mp4` — the section appears automatically |

`sitemap.xml` and `robots.txt` are at the root for search engines.
