# Ajeet Kumar, portfolio

A static site: plain HTML, one stylesheet, one small script. No framework, and nothing to install to host it.

## Change something

| To update | Edit | Then |
|---|---|---|
| Any project story, title, number or caption | `tools/content.py` | run `python3 tools/build.py` |
| Home, About, Contact, header or footer | `tools/build.py` | run `python3 tools/build.py` |
| Colours, type and spacing for the whole site | the tokens at the top of `assets/css/site.css` | nothing, just save |
| Résumé | replace `assets/docs/Ajeet-Kumar-Resume.pdf`, same name | nothing |

The build script needs Python 3 and Pillow (`pip install pillow`). It rewrites every `index.html` and `sitemap.xml`,
so make text changes in `tools/`, not in the HTML files.

## Look at it locally

    python3 -m http.server 8080

Then open http://localhost:8080

## Design system

- Typeface: Mona Sans, variable weight and width, hosted in `assets/fonts/` (open licence included)
- Colour: ink `#13201b`, green `#0b4a37`, marigold `#f5b800`, mist `#edf1ef`, white
- Marigold marks trade-offs and the main action on green. Use it sparingly.

## Folders

- `assets/img/` optimised images the pages use: covers, screens, websites, social, video stills
- `assets/work/` original artwork, opened by the full-size viewer
- `projects/` and `work/` the pages
