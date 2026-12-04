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
    if (hint) {
      hint.addEventListener('click', openInvite);
      hint.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          openInvite();
        }
      });
    }
    window.setTimeout(openInvite, 2000);
  }

  /* ---------- venue map link ---------- */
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
      hint2.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.5-6.2 6.5-11a6.5 6.5 0 1 0-13 0C5.5 14.8 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/></svg><span>Open in maps</span>';
      link.appendChild(hint2);
      venue.classList.add('is-linked');
    }
  }

  /* ---------- hearts drifting inside the card ---------- */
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

  /* ---------- entrance: rose petals and hearts ---------- */
  var PETAL_TONES = [['#d9a3b0', '#6d1f2a'], ['#e0b4bd', '#8a2f3a'], ['#c98a9a', '#4a1219'], ['#e6c2c8', '#a8485a'], ['#cf93a2', '#330b10']];
  var HEART_FILLS = ['#cf93a2', '#c07f90', '#e0b4bd'];

  function petal(layer, far) {
    var el = document.createElement('div');
    var isHeart = Math.random() < (far ? 0.1 : 0.32);
    el.className = isHeart ? 'fall-heart' : 'petal';
    var inner = document.createElement('span');
    var size = far ? 24 + Math.random() * 24 : 11 + Math.random() * 15;
    if (isHeart) {
      el.style.setProperty('--w', (far ? size * 0.7 : size * 0.85).toFixed(1) + 'px');
      el.style.setProperty('--fill', HEART_FILLS[(Math.random() * HEART_FILLS.length) | 0]);
      el.style.setProperty('--o', (far ? 0.12 + Math.random() * 0.1 : 0.18 + Math.random() * 0.22).toFixed(3));
    } else {
      el.style.setProperty('--w', size.toFixed(1) + 'px');
      el.style.setProperty('--h', (size * (1.08 + Math.random() * 0.34)).toFixed(1) + 'px');
      var tone = PETAL_TONES[(Math.random() * PETAL_TONES.length) | 0];
      el.style.setProperty('--c1', tone[0]);
      el.style.setProperty('--c2', tone[1]);
      el.style.setProperty('--o', (far ? 0.05 + Math.random() * 0.06 : 0.38 + Math.random() * 0.3).toFixed(3));
    }
    var xPct = far ? Math.random() * 100 : (Math.random() < 0.5 ? Math.random() * 22 : 78 + Math.random() * 22);
    el.style.setProperty('--x', xPct.toFixed(2) + '%');
    el.style.setProperty('--dx', (far ? Math.random() * 120 - 60 : Math.random() * 46 - 23).toFixed(0) + 'px');
    el.style.setProperty('--rot', (Math.random() * 520 - 260).toFixed(0) + 'deg');
    el.style.setProperty('--d', (far ? 26 + Math.random() * 16 : 13 + Math.random() * 13).toFixed(1) + 's');
    el.style.setProperty('--delay', (-Math.random() * (far ? 40 : 22)).toFixed(1) + 's');
    el.appendChild(inner);
    layer.appendChild(el);
  }

  if (!reduce) {
    var near = document.getElementById('petals-near');
    var far = document.getElementById('petals-far');
    var i2;
    if (far) for (i2 = 0; i2 < 7; i2++) petal(far, true);
    if (near) for (i2 = 0; i2 < 16; i2++) petal(near, false);
  }

  /* ---------- music ---------- */
  var audio = document.getElementById('music');
  var btn = document.getElementById('audio-toggle');
  var label = document.getElementById('audio-label');
  var ctx = null, state = 'idle', fadeTimer = null;

  function setState(s) {
    state = s;
    if (btn) {
      btn.classList.toggle('is-muted', s !== 'playing');
      btn.classList.toggle('is-idle', s === 'idle' || s === 'blocked');
      if (s === 'playing') btn.classList.remove('is-hinting');
      btn.setAttribute('aria-pressed', s === 'playing' ? 'false' : 'true');
      btn.setAttribute('aria-label', s === 'playing' ? 'Mute music' : 'Play music');
    }
    if (label) {
      label.textContent = s === 'playing' ? 'Sound on' : (s === 'muted' ? 'Sound off' : 'Tap for sound');
    }
  }

  function unlockCtx() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (C) { try { ctx = new C(); } catch (e) { ctx = null; } }
    }
    if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    if (ctx) {
      try {
        var b = ctx.createBuffer(1, 1, 22050);
        var src = ctx.createBufferSource();
        src.buffer = b;
        src.connect(ctx.destination);
        src.start(0);
      } catch (e) {}
    }
  }

  function fadeLoop() {
    if (fadeTimer) return;
    fadeTimer = window.setInterval(function () {
      if (!audio || audio.paused) return;
      var d = audio.duration || 0, t = audio.currentTime, f = 0.5, v = 1;
      if (d > 2 * f) {
        if (t < f) v = t / f;
        else if (t > d - f) v = (d - t) / f;
      }
      audio.volume = Math.max(0, Math.min(1, v));
    }, 60);
  }

  function tryPlay() {
    if (!audio) return;
    var p;
    try { p = audio.play(); } catch (e) { setState('blocked'); return; }
    if (p && p.then) {
      p.then(function () { setState('playing'); fadeLoop(); })
       .catch(function () { setState('blocked'); });
    } else {
      setState('playing');
      fadeLoop();
    }
  }

  function pauseAudio() {
    if (audio) { try { audio.pause(); } catch (e) {} }
    setState('muted');
  }

  setState('idle');

  if (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();
      unlockCtx();
      if (state === 'playing') pauseAudio(); else tryPlay();
    });
  }

  function firstGesture() {
    unlockCtx();
    if (state !== 'playing' && state !== 'muted') tryPlay();
  }

  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (btn && (e.target === btn || btn.contains(e.target))) return;
      firstGesture();
    }, { passive: true });
  });

  if (!reduce) tryPlay();
  else setState('muted');

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && state === 'playing' && audio && audio.paused) tryPlay();
  });

  window.setTimeout(function () {
    if (state !== 'playing' && btn) btn.classList.add('is-hinting');
  }, 3600);

  window.__audio = function () {
    return {
      state: state,
      paused: audio ? audio.paused : null,
      time: audio ? +audio.currentTime.toFixed(2) : null,
      duration: audio ? +(audio.duration || 0).toFixed(2) : null,
      volume: audio ? +audio.volume.toFixed(2) : null,
      ctx: ctx ? ctx.state : null
    };
  };
})();
