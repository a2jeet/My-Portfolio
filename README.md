# Ajeet Kumar, portfolio

A static site: plain HTML, one stylesheet, one small script. No framework, and nothing to install to host it.

## Change something

| To update | Edit | Then |
|---|---|---|
| Any project story, title, number or caption | `tools/content.py` | run `python3 tools/build.py` |
| Home, About, Contact, header or footer | `tools/build.py` | run `python3 tools/build.py` |
| Colours, type and spacing for the whole site | the tokens at the top of `assets/css/site.css` | run `python3 tools/build.py` |
| Résumé | replace `assets/docs/Ajeet-Kumar-Resume.pdf`, same name | run `python3 tools/build.py` |

The build script needs Python 3 and Pillow (`pip install pillow`). It rewrites every `index.html`,
so make text changes in `tools/`, not in the HTML files.

Each page links to its CSS, script and images with a version stamp (`?v=...`). After changing any of those files,
run the build again so returning visitors get the new version.

## Look at it locally

    python3 -m http.server 8080

Then open http://localhost:8080

## Design system

- Typeface: Mona Sans, variable weight and width, hosted in `assets/fonts/` (open licence included)
- Colour: ink `#15131f`, iris `#4b33f0` (actions), lilac `#e6e1ff`, coral `#ff6b4a`, mist `#f4f3f8`, white
- Iris is for actions and key numbers, lilac for results. Coral marks trade-offs only.

## Search engines

Every page carries a `noindex` tag, set once in `tools/build.py`. Remove that line and rebuild to be listed again.
Keep `robots.txt` open: crawlers must be able to read a page to see the tag.

## Folders

- `assets/img/` optimised images the pages use: covers, screens, websites, social, video stills
- `assets/work/` original artwork, opened by the full-size viewer
- `projects/` and `work/` the pages
