/* Shared chrome for every page: header, footer, breadcrumbs, skip link and menus. */
(function () {
  var script = document.currentScript || Array.from(document.scripts).find(function (s) { return /assets\/js\/shell\.js/.test(s.src); });
  var src = script ? script.getAttribute('src') || '' : '';
  var root = src.replace(/\/?assets\/js\/shell\.js(?:\?.*)?$/, '') || '.';
  function u(path) { return root + path; }
  var EMAIL = 'a2jeet@gmail.com', LINKEDIN = 'https://www.linkedin.com/in/a2jeet/', RESUME = u('/assets/docs/Ajeet-Kumar-Resume.pdf');
  var WORK = [
    ['/work/uiux/index.html', 'UI/UX & product design'],
    ['/work/website/index.html', 'Website design'],
    ['/work/social/index.html', 'Social & campaign creative'],
    ['/work/video/index.html', 'Video & motion'],
    ['/work/print/index.html', 'Brochures & print'],
    ['/work/event/index.html', 'Event & experiential'],
    ['/work/index.html', 'View all work']
  ];

  function header() {
    return '<header class="pf-header"><div class="container pf-nav"><a class="pf-brand" href="' + u('/index.html') + '"><strong>Ajeet Kumar</strong><span>UI/UX Design Manager</span></a>' +
      '<nav class="pf-links" aria-label="Primary navigation"><a href="' + u('/index.html') + '">Home</a><a href="' + u('/about/index.html') + '">About</a>' +
      '<div class="pf-work"><button type="button" aria-haspopup="true" aria-expanded="false">Work</button><div class="pf-menu">' +
      WORK.map(function (w) { return '<a href="' + u(w[0]) + '">' + w[1] + ' <span>→</span></a>'; }).join('') + '</div></div>' +
      '<a href="' + u('/contact/index.html') + '">Contact</a><a class="pf-resume-link" href="' + RESUME + '" target="_blank" rel="noopener">Résumé</a></nav>' +
      '<a class="pf-cta" href="' + RESUME + '" target="_blank" rel="noopener">Résumé ↓</a>' +
      '<button class="pf-mobile" type="button" aria-expanded="false" aria-label="Open menu">☰</button></div></header>';
  }

  function footer() {
    return '<footer class="pf-footer"><div class="container"><div class="pf-footer-grid">' +
      '<div><h3>Design with purpose. Deliver with impact.</h3><p>UI/UX Design Manager with 17+ years across enterprise products, design systems, websites and brand — leading teams that turn complex problems into clear experiences.</p></div>' +
      '<div><strong>Explore</strong><a href="' + u('/work/index.html') + '">Selected work</a><a href="' + u('/work/uiux/index.html') + '">Case studies</a><a href="' + u('/about/index.html') + '">About me</a><a href="' + u('/contact/index.html') + '">Contact</a></div>' +
      '<div><strong>Connect</strong><a href="mailto:' + EMAIL + '">' + EMAIL + '</a><a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn ↗</a><a href="' + RESUME + '" target="_blank" rel="noopener">Download résumé (PDF)</a></div>' +
      '</div><small>© ' + new Date().getFullYear() + ' Ajeet Kumar · Greater Noida West, India</small></div></footer>';
  }

  function replaceChrome() {
    var old = document.querySelector('.site-header,.pf-header');
    if (old) old.outerHTML = header(); else document.body.insertAdjacentHTML('afterbegin', header());
    var oldFoot = document.querySelector('.site-footer,.pf-footer');
    if (oldFoot) oldFoot.outerHTML = footer(); else document.body.insertAdjacentHTML('beforeend', footer());
  }

  function trail() {
    var p = location.pathname.replace(/\/+$/, '');
    if (!/\/(work|projects)\//.test(p) || document.querySelector('.pf-trail')) return;
    var title = document.title.split('|')[0].trim(), pieces = ['<a href="' + u('/work/index.html') + '">Work</a>'], back = u('/work/index.html');
    var cats = [['uiux', 'UI/UX design'], ['social', 'Social & campaign creative'], ['video', 'Video & motion'], ['print', 'Brochures & print'], ['event', 'Event & experiential']];
    if (/\/work\/website\/[^/]+\//.test(p)) { pieces.push('<span>›</span><a href="' + u('/work/website/index.html') + '">Website design</a><span>›</span><span>' + title + '</span>'); back = u('/work/website/index.html'); }
    else if (/\/work\/website/.test(p)) pieces.push('<span>›</span><span>Website design</span>');
    else if (/\/projects\//.test(p)) { pieces.push('<span>›</span><a href="' + u('/work/uiux/index.html') + '">UI/UX design</a><span>›</span><span>' + title + '</span>'); back = u('/work/uiux/index.html'); }
    else cats.forEach(function (c) { if (p.indexOf('/work/' + c[0]) > -1) pieces.push('<span>›</span><span>' + c[1] + '</span>'); });
    var main = document.querySelector('main');
    if (main) main.insertAdjacentHTML('beforebegin', '<div class="pf-trail"><div class="container"><div class="pf-crumbs">' + pieces.join('') + '</div><a class="pf-back" href="' + back + '">← Back</a></div></div>');
  }

  function interactions() {
    var mob = document.querySelector('.pf-mobile'), links = document.querySelector('.pf-links'), work = document.querySelector('.pf-work');
    if (mob && links) mob.addEventListener('click', function () { var open = links.classList.toggle('open'); mob.setAttribute('aria-expanded', String(open)); mob.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
    var wb = work && work.querySelector('button');
    if (wb) wb.addEventListener('click', function () { var isOpen = work.classList.toggle('open'); wb.setAttribute('aria-expanded', isOpen ? 'true' : 'false'); });
    document.addEventListener('click', function (e) { if (work && !work.contains(e.target)) { work.classList.remove('open'); if (wb) wb.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.pf-links.open,.pf-work.open').forEach(function (n) { n.classList.remove('open'); });
      document.querySelectorAll('.pf-header button').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (mob) mob.setAttribute('aria-label', 'Open menu');
    });
  }

  function run() {
    replaceChrome(); trail(); interactions();
    var main = document.querySelector('main');
    if (main) { main.id = 'main-content'; document.body.insertAdjacentHTML('afterbegin', '<a class="pf-skip" href="#main-content">Skip to content</a>'); }
    document.querySelectorAll('.pf-links a').forEach(function (a) { if (a.pathname === location.pathname) a.setAttribute('aria-current', 'page'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
