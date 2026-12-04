(function () {
  var inv = document.getElementById('inv');
  if (!inv) return;
  var env = document.querySelector('.inv-env');
  var hint = document.querySelector('.inv-hint');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var startOpen = /(?:\?|&)open\b/.test(window.location.search);

  function openInvite() {
    if (inv.classList.contains('is-opening') || inv.classList.contains('is-open')) return;
    inv.classList.add('is-opening');
    if (hint) hint.textContent = 'Opening';
    window.setTimeout(function () { inv.classList.add('is-open'); }, 1250);
  }

  if (startOpen || reduce) {
    inv.classList.add('is-open');
  } else {
    if (env) env.addEventListener('click', openInvite);
    window.setTimeout(openInvite, 2000);
  }

  // One-line edit when the Google Maps link arrives: paste it here.
  var MAP_URL = 'https://maps.apple/p/H9v5NiEEXwpfGh';

  if (MAP_URL) {
    var venue = document.getElementById('venue');
    var body = venue && venue.querySelector('.inv-venue-body');
    if (venue && body) {
      var link = document.createElement('a');
      link.className = 'inv-venue-body';
      link.href = MAP_URL;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.innerHTML = body.innerHTML;
      body.parentNode.replaceChild(link, body);
      var hint2 = document.createElement('span');
      hint2.className = 'inv-venue-open';
      hint2.textContent = 'Open in maps';
      venue.appendChild(hint2);
      venue.classList.add('is-linked');
    }
  }

  if (!reduce) {
    var host = document.querySelector('.hearts');
    if (host) {
      for (var i = 0; i < 16; i++) {
        var h = document.createElement('span');
        h.className = 'heart';
        var size = 10 + Math.random() * 17;
        h.style.width = size.toFixed(1) + 'px';
        h.style.height = size.toFixed(1) + 'px';
        h.style.left = (4 + Math.random() * 92).toFixed(2) + '%';
        h.style.top = (4 + Math.random() * 92).toFixed(2) + '%';
        h.style.setProperty('--o', (0.07 + Math.random() * 0.1).toFixed(3));
        h.style.setProperty('--dx', (Math.random() * 26 - 13).toFixed(1) + 'px');
        h.style.setProperty('--dy', (-(40 + Math.random() * 90)).toFixed(0) + 'px');
        h.style.setProperty('--d', (26 + Math.random() * 24).toFixed(1) + 's');
        h.style.setProperty('--delay', (-Math.random() * 40).toFixed(1) + 's');
        host.appendChild(h);
      }
    }
  }
})();
