(function () {
  var BASE = 'content/';
  var nav = document.getElementById('nav'), doc = document.getElementById('doc');
  var q = document.getElementById('q'), results = document.getElementById('results');
  var manifest = [], cache = {};

  // header menu
  var links = document.getElementById('links');
  document.getElementById('menu').addEventListener('click', function () { links.classList.toggle('open'); });

  function slugify(t) {
    return t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function find(plugin, slug) {
    var m = manifest.filter(function (x) { return x.id === plugin; })[0];
    if (!m) return null;
    var i = m.pages.map(function (p) { return p.slug; }).indexOf(slug);
    return i < 0 ? null : { m: m, i: i, page: m.pages[i] };
  }

  function get(plugin, slug) {
    var k = plugin + '/' + slug;
    if (cache[k]) return Promise.resolve(cache[k]);
    return fetch(BASE + k + '.md').then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (t) { return (cache[k] = t); });
  }

  function buildNav(cur) {
    var h = '<button class="btn ghost sm toggle" id="tg">Pages</button><div id="navbody">';
    manifest.forEach(function (m) {
      h += '<div class="group"><h4>' + esc(m.name) + '</h4><small>' + esc(m.blurb) + '</small>';
      m.pages.forEach(function (p) {
        var on = cur && cur.m.id === m.id && cur.page.slug === p.slug;
        h += '<a href="#/' + m.id + '/' + p.slug + '"' + (on ? ' class="on"' : '') + '>' + esc(p.title) + '</a>';
      });
      h += '</div>';
    });
    nav.innerHTML = h + '</div>';
    var tg = document.getElementById('tg'), body = document.getElementById('navbody');
    if (window.matchMedia('(max-width:860px)').matches) body.style.display = 'none';
    var on = nav.querySelector('a.on');
    if (on && !window.matchMedia('(max-width:860px)').matches) nav.scrollTop = Math.max(0, on.offsetTop - nav.clientHeight / 2 + on.offsetHeight / 2);
    tg.onclick = function () { body.style.display = body.style.display === 'none' ? 'block' : 'none'; };
  }

  function render(md, cur) {
    var renderer = new marked.Renderer();
    renderer.heading = function (text, level, raw) {
      return '<h' + level + ' id="' + slugify(raw) + '">' + text + '</h' + level + '>';
    };
    renderer.link = function (href, title, text) {
      var m = /^([\w-]+)\.md(?:#(.*))?$/.exec(href || '');
      if (m) {
        var slug = m[1] === 'README' ? 'overview' : m[1];
        if (find(cur.m.id, slug)) return '<a href="#/' + cur.m.id + '/' + slug + (m[2] ? '/' + m[2] : '') + '">' + text + '</a>';
        return text; // page not published
      }
      if (href && href.charAt(0) === '#') return '<a href="#/' + cur.m.id + '/' + cur.page.slug + '/' + href.slice(1) + '">' + text + '</a>';
      if (/^https?:/.test(href)) return '<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + text + '</a>';
      return text;
    };
    renderer.table = function (header, body) {
      return '<div class="tablewrap"><table><thead>' + header + '</thead><tbody>' + body + '</tbody></table></div>';
    };
    var html = marked.parse(md, { renderer: renderer, gfm: true });
    return DOMPurify.sanitize(html, { ADD_ATTR: ['target'] });
  }

  function show(plugin, slug, anchor) {
    var cur = find(plugin, slug);
    if (!cur) return home();
    q.value = ''; results.hidden = true; nav.hidden = false;
    buildNav(cur);
    get(plugin, slug).then(function (md) {
      var prev = cur.m.pages[cur.i - 1], next = cur.m.pages[cur.i + 1];
      doc.innerHTML = '<div class="crumb">' + esc(cur.m.name) + ' docs</div>' + render(md, cur) +
        '<div class="pager">' +
        (prev ? '<a href="#/' + plugin + '/' + prev.slug + '"><small>Previous</small>' + esc(prev.title) + '</a>' : '<span></span>') +
        (next ? '<a class="nx" href="#/' + plugin + '/' + next.slug + '"><small>Next</small>' + esc(next.title) + '</a>' : '') +
        '</div>';
      doc.querySelectorAll('pre').forEach(function (pre) {
        var b = document.createElement('button');
        b.className = 'copy'; b.type = 'button'; b.textContent = 'Copy';
        b.onclick = function () {
          var t = pre.querySelector('code').innerText;
          (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () {
            b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1400);
          }, function () { b.textContent = 'Press Ctrl+C'; });
        };
        pre.appendChild(b);
      });
      document.title = cur.page.title + ' | ' + cur.m.name + ' docs';
      var el = anchor && document.getElementById(anchor);
      if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
    }).catch(function () { doc.innerHTML = '<p class="muted">Could not load this page.</p>'; });
  }

  function home() {
    buildNav(null);
    document.title = 'Docs | Vasilew';
    var h = '<div class="crumb">Documentation</div><h1>Plugin docs</h1><p class="muted">Guides for installing, configuring and using my plugins.</p><div class="hub">';
    manifest.forEach(function (m) {
      h += '<a href="#/' + m.id + '/' + m.pages[0].slug + '"><b>' + esc(m.name) + '</b><span>' + esc(m.blurb) + '</span></a>';
    });
    doc.innerHTML = h + '</div>';
  }

  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if (p.length >= 2 && p[0] && p[1]) show(p[0], p[1], p[2]); else home();
  }

  // show the scrollbar while scrolling
  [nav, results].forEach(function (el) {
    var t;
    el.addEventListener('scroll', function () { el.classList.add('scrolling'); clearTimeout(t); t = setTimeout(function () { el.classList.remove('scrolling'); }, 900); }, { passive: true });
  });

  // search
  var all = null;
  function loadAll() {
    if (all) return Promise.resolve(all);
    var jobs = [];
    manifest.forEach(function (m) { m.pages.forEach(function (p) { jobs.push(get(m.id, p.slug).then(function (t) { return { m: m, p: p, t: t }; })); }); });
    return Promise.all(jobs).then(function (r) { return (all = r); });
  }
  q.addEventListener('input', function () {
    var term = q.value.trim().toLowerCase();
    if (term.length < 2) { results.hidden = true; nav.hidden = false; return; }
    loadAll().then(function (docs) {
      var hits = [];
      docs.forEach(function (d) {
        var low = d.t.toLowerCase(), i = low.indexOf(term);
        var inTitle = d.p.title.toLowerCase().indexOf(term) >= 0;
        if (i < 0 && !inTitle) return;
        var s = i < 0 ? '' : d.t.slice(Math.max(0, i - 40), i + 90).replace(/\s+/g, ' ').replace(/[#*`|>]/g, '');
        hits.push({ score: (inTitle ? 100 : 0) + low.split(term).length, d: d, s: s });
      });
      hits.sort(function (a, b) { return b.score - a.score; });
      results.hidden = false; nav.hidden = true;
      results.innerHTML = hits.length ? hits.slice(0, 12).map(function (h) {
        return '<a href="#/' + h.d.m.id + '/' + h.d.p.slug + '"><b>' + esc(h.d.p.title) + '</b><span>' + esc(h.d.m.name) + (h.s ? ' &middot; ...' + esc(h.s) + '...' : '') + '</span></a>';
      }).join('') : '<p>No results for "' + esc(term) + '".</p>';
    });
  });
  results.addEventListener('click', function () { nav.hidden = false; });

  fetch(BASE + 'manifest.json').then(function (r) { return r.json(); }).then(function (m) {
    manifest = m; route(); window.addEventListener('hashchange', route);
  }).catch(function () { doc.innerHTML = '<p class="muted">Could not load the documentation.</p>'; });
})();
