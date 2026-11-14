(function () {
  var tabs = document.getElementById('tabs'), list = document.getElementById('list'), q = document.getElementById('q');
  var data = null, cur = 'all';
  document.getElementById('y').textContent = new Date().getFullYear();
  var links = document.getElementById('links');
  document.getElementById('menu').addEventListener('click', function () { links.classList.toggle('open'); });

  var LABEL = { available: 'Available', service: 'Service', soon: 'Coming soon' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function safeHref(h) { return /^(https?:|\.\.?\/|#|\/)/.test(h) ? h : '#'; }

  function counts() {
    var c = { all: data.items.length };
    data.categories.forEach(function (k) { c[k.id] = data.items.filter(function (i) { return i.category === k.id; }).length; });
    return c;
  }

  function drawTabs() {
    var c = counts();
    var h = '<button class="tab" role="tab" data-id="all" aria-selected="' + (cur === 'all') + '">All <em>' + c.all + '</em></button>';
    data.categories.forEach(function (k) {
      h += '<button class="tab" role="tab" data-id="' + k.id + '" aria-selected="' + (cur === k.id) + '">' + esc(k.name) + ' <em>' + c[k.id] + '</em></button>';
    });
    tabs.innerHTML = h;
  }

  function card(i) {
    var h = '<article class="item"><h3>' + esc(i.name) + '<span class="badge ' + esc(i.status) + '">' + esc(LABEL[i.status] || i.status) + '</span></h3>';
    h += '<p>' + esc(i.summary) + '</p>';
    if (i.tags && i.tags.length) h += '<ul class="tags">' + i.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    if (i.links && i.links.length) {
      h += '<div class="row">' + i.links.map(function (l, n) {
        return '<a class="btn ' + (n ? 'ghost' : 'primary') + ' sm" href="' + safeHref(l.href) + '"' + (/^https?:/.test(l.href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(l.label) + '</a>';
      }).join('') + '</div>';
    }
    return h + '</article>';
  }

  function draw() {
    var term = q.value.trim().toLowerCase(), out = '', shown = 0;
    data.categories.forEach(function (k) {
      if (cur !== 'all' && cur !== k.id) return;
      var items = data.items.filter(function (i) {
        if (i.category !== k.id) return false;
        return !term || (i.name + ' ' + i.summary + ' ' + (i.tags || []).join(' ')).toLowerCase().indexOf(term) >= 0;
      });
      if (term && !items.length) return;
      shown++;
      out += '<section class="sect" id="' + k.id + '"><div class="sect-head"><div class="ico">' + k.icon + '</div><h2>' + esc(k.name) + '</h2></div><p class="blurb">' + esc(k.blurb) + '</p>';
      if (items.length) out += '<div class="items">' + items.map(card).join('') + '</div>';
      else out += '<div class="empty"><b>Coming soon</b>Nothing here yet. Tell me what you need and I will make it.<div class="row"><a class="btn primary sm" href="https://www.fiverr.com/vasilew_" target="_blank" rel="noopener noreferrer">Request one</a><a class="btn ghost sm" href="https://discord.gg/chQDaW3QXc" target="_blank" rel="noopener noreferrer">Discord</a></div></div>';
      out += '</section>';
    });
    list.innerHTML = shown ? out : '<p class="none">No results for "' + esc(q.value) + '".</p>';
  }

  function setCat(id) {
    cur = id; drawTabs(); draw();
    try { history.replaceState(null, '', id === 'all' ? location.pathname : '#' + id); } catch (e) {}
  }

  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('.tab'); if (b) setCat(b.dataset.id);
  });
  q.addEventListener('input', draw);

  fetch('catalog.json').then(function (r) { return r.json(); }).then(function (d) {
    data = d;
    var h = location.hash.slice(1);
    if (data.categories.some(function (k) { return k.id === h; })) cur = h;
    drawTabs(); draw();
  }).catch(function () { list.innerHTML = '<p class="none">Could not load the catalog.</p>'; });
})();
