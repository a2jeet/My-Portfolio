#!/usr/bin/env python3
"""Builds every HTML page from content.py. Needs Python 3 and Pillow (pip install pillow).
Run from anywhere:  python3 tools/build.py"""
import os, html, json, re, hashlib
from PIL import Image
from content import *

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://a2jeet.com/"
CV = "assets/docs/Ajeet-Kumar-Resume.pdf"
LI = "https://www.linkedin.com/in/a2jeet/"
pages = []
_sz = {}
def size(p):
    if p not in _sz:
        with Image.open(os.path.join(ROOT, p)) as i: _sz[p] = i.size
    return _sz[p]
def e(s): return html.escape(s, quote=True)
def img(src, alt="", eager=False, cls=""):
    w, h = size(src)
    return f'<img src="@/{src}" alt="{e(alt)}" width="{w}" height="{h}"' + (' fetchpriority="high"' if eager else ' loading="lazy" decoding="async"') + (f' class="{cls}"' if cls else '') + '>'
def zoom(src, alt, group, big=None, cls=""):
    return f'<a href="@/{big or src}" data-zoom="{group}"' + (f' class="{cls}"' if cls else '') + f'>{img(src, alt)}</a>'

_ver = {}
def stamp(m):
    """Adds ?v=<hash of the file> so browsers never mix a new page with an old stylesheet, script or image."""
    p = m.group(1)
    if p not in _ver:
        with open(os.path.join(ROOT, p), "rb") as f: _ver[p] = hashlib.md5(f.read()).hexdigest()[:8]
    return f"@/{p}?v={_ver[p]}"
def write(path, title, desc, body, nav="", close=True, og="assets/site/og-image.jpg", ld=""):
    depth = path.count("/")
    rel = "/".join([".."] * depth) or "."
    url = SITE + path.replace("index.html", "")
    def link(h, t, k): return f'<a href="@/{h}"' + (' aria-current="page"' if nav == k else '') + f'>{t}</a>'
    top = f'<a class="skip" href="#main">Skip to content</a>\n<header class="top"><div class="wrap"><a class="name" href="@/index.html">Ajeet Kumar</a><nav aria-label="Main">{link("work/index.html","Work","work")}{link("about/index.html","About","about")}{link("contact/index.html","Contact","contact")}</nav></div></header>'
    cta = f'''<div class="cols"><div><h2>Need someone to lead design, end to end?</h2><p class="lead">I’m open to senior design leadership roles. I’m happy to walk you through any project here, including what I’d do differently.</p></div>
<div class="actions"><a class="btn" href="mailto:a2jeet@gmail.com?subject=Design%20leadership%20role">Email Ajeet</a><a class="btn line" href="@/{CV}">Download résumé</a></div></div>''' if close else ''
    foot = f'<footer class="close"><div class="wrap"{"" if close else " style=padding-top:0"}>{cta}<div class="foot"{"" if close else " style=border:0;margin-top:0;padding-top:36px"}><span>Ajeet Kumar, Greater Noida West, India</span><a href="mailto:a2jeet@gmail.com">a2jeet@gmail.com</a><a href="tel:+919971675324">+91 99716 75324</a><a href="{LI}">LinkedIn</a><a href="@/{CV}">Résumé</a></div></div></footer>'
    doc = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="noindex, nofollow, noimageindex">
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#4b33f0">
<meta property="og:type" content="website">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="@/assets/site/favicon.svg" type="image/svg+xml">
<link rel="preload" href="@/assets/fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="@/assets/css/site.css">
{ld}</head>
<body>
{top}
<main id="main">
{body}
</main>
{foot}
<script src="@/assets/js/site.js" defer></script>
</body>
</html>
'''
    out = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(re.sub(r'@/(assets/(?:css|js|img|site|docs|work)/[^"?#]+)', stamp, doc).replace("@/", rel + "/"))
    pages.append(url)

def head(h, p=""): return f'<div class="head"><h2>{h}</h2>' + (f'<p>{p}</p>' if p else '') + '</div>'
def points(items, cls="points"): return f'<div class="{cls}">' + "".join(f'<div><h3>{t}</h3><p>{p}</p></div>' for t, p in items) + '</div>'
def card(c, base, wide=False):
    return f'<a class="card{" wide" if wide else ""}" href="@/{base}{c["slug"]}/index.html"><div class="shot">{img(c["cover"] if c["slug"]!="yoda" else "assets/img/covers/yoda.webp", c["cover_alt"]).replace("<img", "<img style=\"object-position:"+c.get("pos","50% 50%")+"\"")}</div><h3>{c["name"]}</h3><p>{c["card"]}</p><b>{c["proof"]}</b></a>'
def case_grid(order=None):
    cs = CASES; w = [1, 0, 0, 1, 1, 0]
    return '<div class="cases">' + "".join(card(c, "projects/", w[i]) for i, c in enumerate(cs)) + '</div>'
def screen(src, alt, frame, group):
    f = {"phone": "phone", "browser": "browser"}.get(frame, "")
    return zoom(src, alt, group, cls=f)

# ---------------------------------------------------------------- case study
def story(c, base, nxt, nbase):
    o = []
    meta = "".join(f'<dt>{k}</dt><dd>{v}</dd>' for k, v in c["meta"])
    note = f'<div class="renamed">{img(*c["note"][:2])}<p>{c["note"][2]}</p></div>' if c.get("note") else ""
    back = ("work/uiux/index.html", "All product case studies") if base == "projects/" else ("work/website/index.html", "All websites")
    o.append(f'<section class="case-top"><div class="wrap"><a class="back" href="@/{back[0]}">{back[1]}</a><h1>{c["title"]}</h1><div class="row"><div><p class="lead">{c["intro"]}</p>{note}</div><dl class="meta">{meta}</dl></div></div></section>')
    if c.get("tall"): o.append(f'<div class="wrap cover"><div class="pair" style="gap:24px">{img(c["cover"], c["cover_alt"], True)}{img(*c["extra"])}</div></div>')
    else: o.append(f'<div class="cover">{img(c["cover"], c["cover_alt"], True)}</div>')
    if c["numbers"]:
        o.append(f'<div class="wrap"><dl class="numbers" style="--n:{len(c["numbers"])}">' + "".join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in c["numbers"]) + '</dl></div>')
    o.append(f'<section class="section{"" if not c["numbers"] else " mist"}"><div class="wrap split"><h2>{c["problem_h"]}</h2><div class="prose">' + "".join(f"<p>{p}</p>" for p in c["problem"]) + '</div></div></section>')
    if c.get("flow"):
        t, st = c["flow"]
        o.append(f'<section class="section" style="padding-bottom:0"><div class="wrap"><h2>{t}</h2><ol class="flow" style="--n:{len(st)}">' + "".join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in st) + '</ol></div></section>')
    if c.get("shift"):
        x = c["shift"]
        p = "assets/img/screens/ahi-x-"
        rows = "".join(f'<article class="zoomed"><h3>{t}</h3><div class="swap"><figure><div class="crop old">{img(p+k+"-before.webp", "Legacy: " + q)}</div><figcaption><b>Before</b> {q}</figcaption></figure><figure><div class="crop new">{img(p+k+"-after.webp", "New: " + r)}</div><figcaption><b>After</b> {r}</figcaption></figure></div></article>' for k, t, q, r in x["rows"])
        radios = "".join(f'<input type="radio" name="layout" id="lay{n}"{" checked" if n == 0 else ""}>' for n in range(len(x["options"])))
        labels = "".join(f'<label for="lay{n}">{t}</label>' for n, (_, t, _) in enumerate(x["options"]))
        opts = "".join(f'<figure>{zoom(s, t + " layout of the ration screen", "layouts", cls="browser")}<figcaption>{d}</figcaption></figure>' for s, t, d in x["options"])
        o.append(f'''<section class="section shift"><div class="wrap">{head(x["h"], x["intro"])}</div>
<div class="stage" id="wipe"><div class="side then"><span class="tag">Before</span>{img(*x["before"])}</div><div class="side now"><span class="tag">After</span>{img(*x["after"])}</div><div class="handle" aria-hidden="true"><i></i></div><input type="range" min="0" max="100" value="50" aria-label="Move between the legacy screen and the new screen"></div>
<div class="wrap"><p class="soft" style="margin-top:16px">{x["note"]}</p><div class="zooms">{rows}</div>
<div class="layouts">{radios}<div class="bar"><h3>{x["options_h"]}</h3><div class="switch">{labels}</div></div><div class="frames">{opts}</div></div></div></section>''')
    ds = c["decisions"]
    if any(d["pics"] for d in ds):
        r = []
        for i, d in enumerate(ds):
            fr = d["frame"]
            pics = "".join(screen(s, a, fr, "case") for s, a in d["pics"])
            r.append(f'<article class="decision{" flip" if i % 2 else ""}"><div class="words"><h3>{d["title"]}</h3><p class="why">{d["why"]}</p><p class="cost"><strong>The trade-off.</strong> {d["cost"]}</p></div><div class="pic{" bare" if fr=="bare" else ""}">{pics}</div></article>')
        inner = "".join(r)
    else:
        inner = f'<div class="why-list n{len(ds)}">' + "".join(f'<article><h3>{d["title"]}</h3><p>{d["why"]}</p><p class="cost"><strong>The trade-off.</strong> {d["cost"]}</p></article>' for d in ds) + '</div>'
    word = {3: "Three", 4: "Four"}[len(ds)]
    o.append(f'<section class="section{" mist" if c.get("shift") else ""}"><div class="wrap"><div class="head"><h2>{word} decisions that shaped it</h2></div>{inner}</div></section>')
    if c.get("film"):
        v, p, t = c["film"]
        o.append(f'<section class="section mist"><div class="wrap"><figure class="film"><video controls playsinline preload="none" poster="@/{p}" width="1280" height="720" src="@/{v}"></video><figcaption>{t}</figcaption></figure></div></section>')
    if c.get("study"):
        o.append('<section class="section mist"><div class="wrap">' + head("The pages") + '<div class="study">' + "".join(f'<figure>{zoom(s, t + " page design", "case")}<figcaption><h3>{t}</h3><p>{p}</p></figcaption></figure>' for s, t, p in c["study"]) + '</div></div></section>')
    if c.get("screens"):
        sc, fr = c["screens"], c["frame"]
        if fr == "wide":
            g = f'<figure>{zoom(*sc[0], "case")}</figure>'
        else:
            first = 6
            fig = lambda s, t: f'<figure>{screen(s, t, fr, "case")}<figcaption>{t}</figcaption></figure>'
            cl = "screens phones" if fr == "phone" else "screens"
            g = f'<div class="{cl}">' + "".join(fig(*x) for x in sc[:first]) + '</div>'
            if len(sc) > first: g += f'<details><summary>See {len(sc)-first} more screens</summary><div class="{cl}">' + "".join(fig(*x) for x in sc[first:]) + '</div></details>'
        lk = f'<p class="actions"><a class="btn line" href="{c["link"][1]}">{c["link"][0]}</a></p>' if c.get("link") else ''
        o.append(f'<section class="section mist"><div class="wrap"><div class="head"><h2>Selected screens</h2><p>Select any screen to see it full size.</p></div>{g}{lk}</div></section>')
    o.append(f'<section class="section result"><div class="wrap split"><h2>{c["result_h"]}</h2>{points(c["result"])}</div></section>')
    lesson = f'<h2>What I took from it</h2><p class="prose soft" style="margin-top:20px">{c["lesson"]}</p>'
    if c.get("measure"):
        o.append(f'<section class="section"><div class="wrap pair" style="align-items:start"><div>{lesson}</div><div><h2>What I’d track</h2><ul class="measure">' + "".join(f"<li>{m}</li>" for m in c["measure"]) + '</ul></div></div></section>')
    else:
        rel = f'<p style="margin-top:20px"><a href="@/{c["related"][1]}">{c["related"][0]}</a></p>' if c.get("related") else ''
        o.append(f'<section class="section"><div class="wrap split"><h2>What I took from it</h2><div class="prose soft"><p>{c["lesson"]}</p>{rel}</div></div></section>')
    o.append(f'<section class="section mist"><div class="wrap"><a class="next" href="@/{nbase}{nxt["slug"]}/index.html"><div><p class="soft">Next project</p><h2>{nxt["title"]}</h2></div>{img(nxt["cover"], nxt["cover_alt"]).replace("<img", "<img style=\"object-position:" + nxt.get("pos", "50% 50%") + "\"")}</a></div></section>')
    write(f'{base}{c["slug"]}/index.html', f'{c["name"]} | Ajeet Kumar', c["card"], "\n".join(o), "work")

for i, c in enumerate(CASES): story(c, "projects/", CASES[(i + 1) % len(CASES)], "projects/")
for i, c in enumerate(SITES): story(c, "work/website/", SITES[(i + 1) % len(SITES)], "work/website/")

# ---------------------------------------------------------------- home
scale = [("projects/bfc/", S + "bfc-pick.webp", "Handheld"), ("projects/medc/", n("service-dashboard"), "Phone"), ("work/print/", "assets/work/print/brochure-2.webp", "Print"), ("projects/colina/", c_ := S + "colina-portal-policy-page-life.webp", "Browser"), ("work/event/", "assets/work/event/event-5.webp", "Stage")]
facts = [("17+ years", "in UI/UX, web, brand and print design"), ("Around 10 designers", "led at Damco Solutions, from hiring to final review"), ("87% higher ranking", "overall, for the Damco website family"), ("Impact Award", "received at Damco’s 30-year celebration")]
rng = [("Product UX and UI", "Research, journeys, information architecture, wireframes, prototypes and final interface for web, mobile and desktop.", ("work/uiux/index.html", "6 case studies")),
 ("Design systems", "Reusable patterns, component libraries, accessibility standards (WCAG) and handoff that developers can trust.", ("projects/colina/index.html", "See Colina")),
 ("Branding", "Identity direction, guidelines and governance across every channel.", ("work/website/achieva/index.html", "See Achieva")),
 ("Websites", "Corporate, product and campaign sites, from content structure to responsive build review.", ("work/website/index.html", "5 websites")),
 ("Campaign and social graphics", "Post series, carousels and ads made to stop a thumb and carry a point.", ("work/social/index.html", "30 posts, 8 carousels")),
 ("Print collateral", "Brochures, whitepapers, datasheets and press-ready files.", ("work/print/index.html", "5 brochures")),
 ("Presentations", "Executive decks, sales decks and PowerPoint makeovers that hold a room.", None),
 ("Motion graphics", "Brand films, product teasers and launch videos in Premiere Pro and After Effects.", ("work/video/index.html", "4 films")),
 ("Events", "Booths, standees and stage backdrops, designed for distance.", ("work/event/index.html", "6 designs"))]
def range_table():
    return '<ul class="range">' + "".join(f'<li><h3>{a}</h3><p>{b}</p>' + (f'<a href="@/{l[0]}">{l[1]}</a>' if l else '<em>Samples on request</em>') + '</li>' for a, b, l in rng) + '</ul>'
lead_pts = [("Agree on the problem first", "A beautiful screen can’t rescue a confused brief. I get the question right with product, marketing and engineering before anyone opens Figma."),
 ("Critique the work, not the person", "Structured reviews at set points, with clear reasons. Designers leave knowing what to change and why it matters."),
 ("Make quality repeatable", "Shared patterns, design standards and QA checks mean good work doesn’t depend on who was free that week."),
 ("Grow people on real projects", "I hire, mentor and hand over responsibility early, then stay close enough to help.")]
ai = '''<ol class="steps"><li><h3>Explore wider</h3><p>Figma AI, Firefly, Gemini and ChatGPT help the team test more directions early, while changing our minds is still cheap.</p></li>
<li><h3>Produce faster</h3><p>Image variations, draft copy and repetitive production work take less time, so more of it goes into the idea.</p></li>
<li><h3>Review by hand</h3><p>A designer checks every output for accuracy, brand and accessibility. Nothing generated ships without a person’s name behind it.</p></li></ol>'''
ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "Person", "name": "Ajeet Kumar", "jobTitle": "UI/UX Design Manager", "url": SITE, "email": "a2jeet@gmail.com", "worksFor": {"@type": "Organization", "name": "Damco Solutions"}, "address": {"@type": "PostalAddress", "addressLocality": "Greater Noida West", "addressCountry": "IN"}, "sameAs": [LI]}, ensure_ascii=False) + '</script>\n'
def client(n, f, h, t):
    im = f'<img src="@/assets/img/clients/{f}" alt="{"" if t else e(n)}" height="52" loading="lazy">' if f else ""
    inner = im + (f"<span>{n}</span>" if t else "")
    return f'<li>' + (f'<a href="@/{h}index.html">{inner}</a>' if h else f"<div>{inner}</div>") + '</li>'
clients = '<ul class="clients">' + "".join(client(*c) for c in CLIENTS) + '</ul>'
skills = '<ol class="skills">' + "".join(f'<li><h3>{a}</h3><p>{b}</p><ul>' + "".join(f"<li>{x}</li>" for x in l) + '</ul></li>' for a, b, l in SKILLS) + '</ol>'
kit = '<div class="kit">' + "".join(f'<div><h3>{g}</h3><ul>' + "".join(f'<li><span><img src="@/assets/img/tools/{f}.svg" alt="" width="30" height="30" loading="lazy"></span>{n}</li>' for n, f in l) + '</ul></div>' for g, l in TOOLS) + '</div>'
home = f'''<section class="hero"><div class="wrap"><h1>I lead design from the warehouse scanner to the conference stage.</h1>
<div class="row"><p class="lead">I’m Ajeet Kumar, a UI/UX design manager. For 17+ years I’ve turned complicated products into clear ones, and built teams that do the same across product, brand, print and motion.</p>
<div class="actions"><a class="btn" href="#work">See the work</a><a class="btn line" href="@/{CV}">Download résumé</a></div></div></div>
<div class="scale" tabindex="0" role="region" aria-label="Work at five sizes"><ol>{"".join(f'<li><a href="@/{h}index.html">{img(s, "", True)}<span>{t}</span></a></li>' for h, s, t in scale)}</ol></div></section>
<section class="section"><div class="wrap"><dl class="facts">{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in facts)}</dl></div></section>
<section class="section mist"><div class="wrap">{head("Brands I’ve designed for", "Insurers, software companies, manufacturers and start-ups, across products, websites and campaigns.")}{clients}</div></section>
<section class="section" id="work"><div class="wrap">{head("Hard problems, made easy to use", "Six products from insurance, logistics, utilities, FinTech, agriculture and travel. Each story covers the problem, the decisions and what they cost.")}{case_grid()}</div></section>
<section class="section mist"><div class="wrap">{head("One lead for the whole design brief", "Products, campaigns and events often end up with different suppliers and different standards. I run them as one practice.")}{range_table()}</div></section>
<section class="section"><div class="wrap">{head("Skills, in the order the work needs them", "Good design is a process before it is a picture. These are the skills I bring to each stage.")}{skills}</div></section>
<section class="section mist"><div class="wrap split"><div><h2>How I lead a design team</h2><p class="soft" style="margin-top:20px;max-width:38ch">I manage the team and the standard. I also stay close enough to the craft to fix the spacing myself.</p></div>{points(lead_pts)}</div></section>
<section class="section"><div class="wrap">{head("Tools I work with", "The tool matters less than the thinking, but knowing it well makes the thinking faster.")}{kit}</div></section>
<section class="section mist"><div class="wrap">{head("AI speeds up the middle. People own both ends.", "AI tools are part of how my team works every day, with one rule: judgement stays with the designer.")}{ai}</div></section>'''
write("index.html", "Ajeet Kumar | UI/UX Design Manager", "UI/UX design manager with 17+ years across product UX, design systems, branding, print, presentations and motion. Leads around 10 designers at Damco Solutions.", home, ld=ld)

# ---------------------------------------------------------------- work indexes
disc = [("website", "Websites", "Five sites for technology, insurance and mobility brands.", "assets/work/website/damco/website-collection.webp"), ("social", "Campaign and social", "30 posts and eight carousels.", "assets/img/social/carousel-08-slide-01.webp"), ("video", "Motion", "Four films for an electric scooter launch.", "assets/img/video/film-01.webp"), ("print", "Print", "Five brochures and flyers.", "assets/work/print/brochure-1.webp"), ("event", "Events", "Six booths, backdrops and stages.", "assets/work/event/event-2.webp"), ("uiux", "Product design", "Six in-depth case studies.", "assets/img/covers/ahi.webp")]
dcards = '<div class="cases thirds">' + "".join(f'<a class="card" href="@/work/{k}/index.html"><div class="shot">{img(i, "")}</div><h3>{t}</h3><p>{p}</p></a>' for k, t, p, i in disc) + '</div>'
def intro(h, p): return f'<section class="case-top"><div class="wrap"><h1>{h}</h1><p class="lead" style="margin-top:28px">{p}</p></div></section>'
write("work/index.html", "Work | Ajeet Kumar", "Product case studies, websites, campaigns, motion, print and event design by Ajeet Kumar.", intro("Work that had to be clear before it could be beautiful.", "Start with the product case studies for how I think. Browse the disciplines for how far it stretches.") + f'<section class="section"><div class="wrap">{case_grid()}</div></section><section class="section mist"><div class="wrap">{head("Browse by discipline")}{dcards}</div></section>', "work")
write("work/uiux/index.html", "Product design | Ajeet Kumar", "Six UI/UX case studies covering logistics, airport mobility, utilities, insurance, agriculture and FinTech.", intro("Complicated systems. Calm screens.", "Six products where the business rules were hard and the interface couldn’t afford to be.") + f'<section class="section"><div class="wrap">{case_grid()}</div></section>', "work")
sites = f'<div class="cases even">' + "".join(card(c, "work/website/").replace('class="card"', 'class="card" style="grid-column:1/-1"') if i == 0 else card(c, "work/website/") for i, c in enumerate(SITES)) + '</div>'
how = '<ol class="flow" style="--n:4">' + "".join(f"<li><b>{a}</b><span>{b}</span></li>" for a, b in [("Structure", "Audience, goal and reading order, agreed before layout."), ("Design", "Type, imagery and modules that give each page a clear job."), ("Refine", "Stakeholder review with reasons, not opinions."), ("Deliver", "Responsive rules, assets and a check of the finished build.")]) + '</ol>'
write("work/website/index.html", "Websites | Ajeet Kumar", "Website design for Damco Solutions, Achieva, Colina Insurance, Caribbean Assurance Brokers and e-Sprinto.", intro("Websites that answer the visitor’s first question first.", "Technology, insurance and mobility brands with a lot to say, and visitors with very little time.") + f'<section class="section"><div class="wrap">{sites}</div></section><section class="section mist"><div class="wrap"><h2>How a site comes together</h2>{how}</div></section>', "work")

def wall(posts, g):
    ext = lambda k: next(x for x in ("jpg", "png") if os.path.exists(f"{ROOT}/assets/work/social/posts/post-{k}.{x}"))
    return '<div class="wall">' + "".join((zoom("assets/img/social/carousel-03.webp", t, g, "assets/work/social/carousels/carousel-03/carousel-03.jpg") if k == "s" else zoom(f"assets/img/social/post-{k}.webp", t, g, f"assets/work/social/posts/post-{k}.{ext(k)}")) for k, t in posts) + '</div>'
def reel(k, t, p):
    d = f"assets/work/social/carousels/carousel-{k}/"
    fs = sorted(f[:-4] for f in os.listdir(f"{ROOT}/{d}") if f.endswith(".jpg"))
    return f'<article class="reel"><h3>{t}</h3><p>{p}</p><ol tabindex="0" aria-label="{e(t)}, slides">' + "".join(f'<li>{zoom(f"assets/img/social/{f}.webp", f"{t}, slide {i+1} of {len(fs)}", "c"+k, d+f+".jpg")}</li>' for i, f in enumerate(fs)) + '</ol></article>'
write("work/social/index.html", "Campaign and social | Ajeet Kumar", "Social posts, event campaigns and LinkedIn carousels designed by Ajeet Kumar.", intro("One idea per post. One reason to swipe.", "Campaign graphics for Damco and Colina, designed as series so each post adds to the last.")
 + f'<section class="section"><div class="wrap" style="overflow:clip">{head("Carousels", "Each one is built like a short talk: a hook, an argument and a way out. Scroll sideways to read them.")}{"".join(reel(*c) for c in CAROUSELS)}</div></section>'
 + f'<section class="section mist"><div class="wrap">{head("Event campaigns", "Invitation, reminder, meet the speaker, takeaways. One look carries each event from first notice to follow-up.")}{wall(EVENT_POSTS,"ev")}</div></section>'
 + f'<section class="section"><div class="wrap">{head("Services and products", "Technical offers reduced to one line and one image.")}{wall(SERVICE_POSTS + [], "sv")}</div></section>', "work")
films = '<div class="films">' + "".join(f'<figure class="film"><video controls playsinline preload="none" poster="@/assets/img/video/film-{k}.webp" width="1920" height="1080" src="@/assets/work/video/video-{k}.mp4"></video><figcaption><h3>{t}</h3><p>{d} {p}</p></figcaption></figure>'.replace(f"<p>{d} ", "<p>") for k, t, d, p, _ in FILMS) + '</div>'
write("work/video/index.html", "Motion | Ajeet Kumar", "Brand film and launch teasers for e-Sprinto electric scooters.", intro("Motion with a reason to move.", "A brand film and three teasers for e-Sprinto. Each one has a single job: explain, charm, tease or reveal.") + f'<section class="section"><div class="wrap">{films}</div></section>', "work")
def pieces(items, d, g): return '<div class="pieces">' + "".join(f'<figure class="piece{" full" if f else ""}">{zoom(f"assets/work/{d}-{k}.webp", t, g)}<figcaption><h3>{t}</h3><p>{p}</p></figcaption></figure>' for k, t, p, f in items) + '</div>'
write("work/print/index.html", "Print | Ajeet Kumar", "Brochures and flyers for insurance, CRM and retail technology.", intro("Print that gets to the point before the page turns.", "Brochures for dense B2B offers, paced so a busy reader leaves with the main idea.") + f'<section class="section"><div class="wrap">{pieces(PRINT,"print/brochure","pr")}</div></section>', "work")
write("work/event/index.html", "Events | Ajeet Kumar", "Exhibition booths, backdrops and conference stages.", intro("Readable from the back of the hall.", "Booths, backdrops and stages, shown as design mockups. The headline works at a distance and the detail rewards anyone who walks up.") + f'<section class="section"><div class="wrap">{pieces(EVENT,"event/event","ev")}</div></section>', "work")

# ---------------------------------------------------------------- about
jobs = [("2014 to present", "Manager, UI/UX Design Leadership", "Damco Solutions, Noida", ["Lead a team of around 10 designers: planning, hiring, creative reviews, quality standards and delivery.", "Drive UX and UI for insurance, FinTech, healthcare, eCommerce and SaaS products, from information architecture to developer handoff.", "Set up the reusable patterns, review framework and design QA that cut rework and make delivery more predictable.", "Work with product, marketing, presales, sales and engineering to turn business requirements into things people can use.", "Brought AI tools into ideation and production, always with human review.", "Oversee campaigns, executive presentations, sales collateral and large event builds. Received the Impact Award at Damco’s 30-year celebration."]),
 ("2011 to 2014", "Senior Visual and Web Designer", "Tangence Solutions, Noida", ["Designed websites, landing pages, banners and icon systems for global B2B technology companies.", "Created emailers, newsletters, brochures and datasheets that supported lead generation.", "Designed booths and event branding for international technology shows, plus PowerPoint makeovers for executives."]),
 ("2008 to 2011", "Web and UI Designer", "Porteck India Infoservices, Noida", ["Designed layouts, icons and interface components for healthcare platforms.", "Built interactive presentations, product demos and computer-based training.", "Worked beside developers in HTML and CSS, which still shapes how I hand off."])]
jl = '<ol class="jobs">' + "".join(f'<li><time>{t}</time><div><h3>{r}</h3><p class="soft">{co}</p><ul>' + "".join(f"<li>{x}</li>" for x in l) + '</ul></div></li>' for t, r, co, l in jobs) + '</ol>'
def spec(rows): return '<dl class="spec">' + "".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in rows) + '</dl>'
tools = spec([("Product design", "Figma, FigJam, Adobe XD, prototyping, design systems"), ("Visual and brand", "Photoshop, Illustrator, InDesign"), ("Motion", "Premiere Pro, After Effects"), ("Presentation", "PowerPoint, Keynote"), ("AI for design", "Figma AI, Adobe Firefly, Gemini, ChatGPT"), ("Team and delivery", "Jira, Miro, Notion, Agile and Scrum, digital asset management")])
edu = spec([("MBA", "Information Technology, Sikkim Manipal University"), ("Bachelor’s degree", "Information Technology, IGNOU"), ("Certificate", "AI for Designers, Interaction Design Foundation"), ("Certificate", "Interaction Design, Interaction Design Foundation"), ("Certificate", "User Experience: The Beginner’s Guide, Interaction Design Foundation")])
days = '''<ol class="steps"><li><h3>Days 1 to 30: listen</h3><p>Meet every designer and the people who depend on them. Review recent work, the backlog and how briefs arrive. Find what slows the team down.</p></li>
<li><h3>Days 31 to 60: steady</h3><p>Agree on quality standards, start a regular critique and fix one painful handoff. Take on a live project to learn the product from the inside.</p></li>
<li><h3>Days 61 to 90: build</h3><p>Share a plan for the team: roles, design system priorities, AI workflow and the few measures we’ll be judged by.</p></li></ol>'''
about = f'''<section class="case-top"><div class="wrap"><h1>A manager who still opens the file.</h1><div class="row"><div class="prose"><p>I started in 2008 designing screens and icons for healthcare software. Then came websites, brochures, booths and films. For more than a decade I’ve led design at Damco Solutions, where a normal week can include an insurance portal, a keynote deck and an exhibition stand.</p><p>That range is why I’m useful as a leader. I know what each craft needs, how long it takes and what good looks like, so I can brief it, staff it and judge it fairly.</p><div class="actions"><a class="btn" href="@/{CV}">Download résumé</a><a class="btn line" href="@/contact/index.html">Get in touch</a></div></div>
<dl class="meta"><dt>Role</dt><dd>UI/UX Design Manager</dd><dt>Based in</dt><dd>Greater Noida West, India</dd><dt>Team</dt><dd>Around 10 designers</dd><dt>Industries</dt><dd>Insurance, FinTech, healthcare, travel, eCommerce, SaaS</dd><dt>Open to</dt><dd>Senior design leadership roles</dd></dl></div></div></section>
<section class="section"><div class="wrap split"><h2>What a team gets from me</h2>{points(lead_pts)}</div></section>
<section class="section mist"><div class="wrap">{head("My first 90 days with a new team", "Every company is different. This is where I’d begin.")}{days}</div></section>
<section class="section"><div class="wrap">{head("Experience")}{jl}</div></section>
<section class="section mist"><div class="wrap pair"><div><h2>Tools</h2>{tools}</div><div><h2>Education and certificates</h2>{edu}</div></div></section>'''
write("about/index.html", "About | Ajeet Kumar", "Ajeet Kumar leads around 10 designers at Damco Solutions. Experience, leadership approach, tools and education.", about, "about")

contact = f'''<section class="case-top" style="padding-bottom:var(--section)"><div class="wrap"><h1>Tell me what needs fixing.</h1><div class="row"><form id="contact-form"><label>Your name<input name="name" autocomplete="name" required></label><label>Subject<input name="subject" required></label><label>Message<textarea name="message" required></textarea></label><button class="btn" type="submit">Open in my email app</button><p id="form-status" role="status"></p></form>
<div><p class="lead">A role, a project or a second opinion on a design team. I’m happy to talk about any of them.</p><dl class="meta" style="margin-top:32px"><dt>Email</dt><dd><a href="mailto:a2jeet@gmail.com">a2jeet@gmail.com</a></dd><dt>Phone</dt><dd><a href="tel:+919971675324">+91 99716 75324</a></dd><dt>LinkedIn</dt><dd><a href="{LI}">linkedin.com/in/a2jeet</a></dd><dt>Location</dt><dd>Greater Noida West, India</dd><dt>Time zone</dt><dd>India, UTC+5:30</dd></dl><div class="actions"><a class="btn line" href="@/{CV}">Download résumé</a></div></div></div></div></section>'''
write("contact/index.html", "Contact | Ajeet Kumar", "Email, phone, LinkedIn and résumé for Ajeet Kumar, UI/UX design manager.", contact, "contact", close=False)

print(len(pages), "pages built")
