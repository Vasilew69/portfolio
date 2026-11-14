(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('y').textContent = new Date().getFullYear();

  // mobile menu
  var links = document.getElementById('links');
  document.getElementById('menu').addEventListener('click', function () { links.classList.toggle('open'); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') links.classList.remove('open'); });

  // scroll reveal
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // count up
  function count(el) {
    var end = +el.dataset.n, t0 = null, dur = 1400;
    if (reduce) { el.textContent = end.toLocaleString('en-US'); return; }
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var nums = document.querySelectorAll('[data-n]');
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); io2.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io2.observe(n); });
  } else nums.forEach(count);

  // fake auction house slots
  var items = ['&#9876;', '&#128142;', '&#127822;', '&#9935;', '&#128737;', '&#127993;', '&#128220;', '&#129683;', '&#127775;'];
  var cls = ['', 'g', 'p', 'o'];
  var s = document.getElementById('slots'), html = '';
  for (var i = 0; i < 27; i++) {
    var filled = i % 9 !== 0 || i === 0 ? (i * 7 % 5 !== 0) : false;
    html += '<div class="slot ' + (filled ? cls[(i * 3) % 4] : '') + '">' + (filled ? items[i % items.length] : '') + '</div>';
  }
  s.innerHTML = html;

  // terminal typing
  var lines = [
    '<span class="dim">$</span> test/run-sync-e2e.sh mysql',
    '<span class="dim">starting 2 servers, 1 database...</span>',
    '<span class="ok">PASS</span> both servers see the payment',
    '<span class="ok">PASS</span> race 1: two servers spend the same money, <span class="hl">only one succeeds</span>',
    '<span class="ok">PASS</span> race 2: two servers spend the same money, <span class="hl">only one succeeds</span>',
    '<span class="ok">PASS</span> listed on B, bought on A',
    '<span class="ok">PASS</span> seller on B paid, buyer on A charged',
    '<span class="ok">PASS</span> claimed item arrived once',
    '<span class="ok">ALL PASSED</span> <span class="caret"></span>'
  ];
  var term = document.getElementById('term');
  if (reduce) { term.innerHTML = lines.join('\n'); return; }
  var n = 0;
  (function next() {
    if (n >= lines.length) return;
    term.innerHTML = lines.slice(0, ++n).join('\n') + (n < lines.length ? ' <span class="caret"></span>' : '');
    setTimeout(next, n === 1 ? 700 : 520);
  })();
})();
