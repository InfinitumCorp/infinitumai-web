// Tabs and deep links, same behaviour as infinitumcorporation.ai.
(function () {
  function select(tab, focus) {
    tab.closest('[data-one-tabs]').querySelectorAll('[role=tab]').forEach(function (t) {
      var yes = t === tab; t.setAttribute('aria-selected', String(yes)); t.tabIndex = yes ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !yes;
    });
    if (focus) tab.focus();
  }
  document.querySelectorAll('[data-one-tabs]').forEach(function (group) {
    var tabs = [].slice.call(group.querySelectorAll('[role=tab]'));
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n, k = e.key, L = tabs.length;
        if (k === 'ArrowDown' || k === 'ArrowRight') n = (i + 1) % L;
        else if (k === 'ArrowUp' || k === 'ArrowLeft') n = (i + L - 1) % L;
        else if (k === 'Home') n = 0; else if (k === 'End') n = L - 1; else return;
        e.preventDefault(); select(tabs[n], true);
      });
    });
  });
  document.querySelectorAll('[data-open-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = document.getElementById('tab-' + a.dataset.openService); if (t) select(t);
    });
  });
  // Mark the current nav section while scrolling the one-page layout.
  var links = [].slice.call(document.querySelectorAll('.one-header nav a[href^="/#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          if (l.getAttribute('href') === '/#' + e.target.id) l.setAttribute('aria-current', 'location');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var s = document.getElementById(l.getAttribute('href').slice(2)); if (s) io.observe(s); });
  }
})();
