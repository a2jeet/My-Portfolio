/* Two small enhancements. Every page works without JavaScript. */
(function () {
  /* 1. Full-size image viewer. Links with data-zoom open here; the same links open the file if scripts are off. */
  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-zoom]'));
  if (links.length && window.HTMLDialogElement) {
    var d = document.createElement('dialog');
    d.className = 'zoom';
    d.setAttribute('aria-label', 'Full-size image');
    d.innerHTML = '<div class="bar"><p></p><button type="button">Previous</button><button type="button">Next</button><button type="button">Close</button></div><img alt="">';
    document.body.appendChild(d);
    var cap = d.querySelector('p'), img = d.querySelector('img'), b = d.querySelectorAll('button'), set = [], i = 0;
    var show = function () {
      var t = set[i].querySelector('img').alt;
      img.src = set[i].href; img.alt = t; cap.textContent = t;
      b[0].disabled = i === 0; b[1].disabled = i === set.length - 1; d.scrollTop = 0;
    };
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        set = links.filter(function (x) { return x.dataset.zoom === a.dataset.zoom; });
        i = set.indexOf(a); show(); d.showModal();
      });
    });
    var go = function (n) { if (set[i + n]) { i += n; show(); } };
    b[0].onclick = function () { go(-1); }; b[1].onclick = function () { go(1); }; b[2].onclick = function () { d.close(); };
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    d.addEventListener('close', function () { img.removeAttribute('src'); set[i].focus(); });
  }
  /* Only one video plays at a time. */
  var vids = document.querySelectorAll('video');
  vids.forEach(function (v) { v.addEventListener('play', function () { vids.forEach(function (o) { if (o !== v) o.pause(); }); }); });
  /* Before and after wipe. Dragging or arrow keys move the line. */
  var w = document.getElementById('wipe');
  if (w) {
    var r = w.querySelector('input'), move = function () { w.style.setProperty('--x', r.value + '%'); };
    r.addEventListener('input', move); move();
  }
  /* 2. Contact form: opens the visitor's email app with the message filled in. */
  var f = document.getElementById('contact-form');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var g = new FormData(f);
    location.href = 'mailto:a2jeet@gmail.com?subject=' + encodeURIComponent(g.get('subject')) + '&body=' + encodeURIComponent(g.get('message') + '\n\n' + g.get('name'));
    document.getElementById('form-status').textContent = 'Your email app should now be open with the message ready. If it isn’t, write to a2jeet@gmail.com.';
  });
})();
