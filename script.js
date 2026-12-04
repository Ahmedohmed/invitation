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
      hint2.textContent = 'Open in maps';
      venue.appendChild(hint2);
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
  var SRC = './music.mp3';
  var XFADE = 0.8;
  var VOL = 4.0;
  var ctx = null, buf = null, master = null, started = false, muted = false, nextAt = 0, timer = null, loading = false;

  function ensureCtx() {
    if (ctx) return true;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return false;
    try { ctx = new C(); } catch (e) { return false; }
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    return true;
  }

  function load() {
    if (loading || buf) return;
    loading = true;
    fetch(SRC).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
      if (!ensureCtx()) return null;
      return ctx.decodeAudioData(b);
    }).then(function (b) { if (b) buf = b; }).catch(function () {});
  }

  function schedule(when) {
    var d = buf.duration;
    var s = ctx.createBufferSource();
    s.buffer = buf;
    var g = ctx.createGain();
    s.connect(g);
    g.connect(master);
    var N = 32, fin = new Float32Array(N), fout = new Float32Array(N);
    for (var i = 0; i < N; i++) {
      var t = i / (N - 1);
      fin[i] = Math.sin(t * Math.PI / 2);
      fout[i] = Math.cos(t * Math.PI / 2);
    }
    g.gain.setValueCurveAtTime(fin, when, XFADE);
    g.gain.setValueCurveAtTime(fout, when + d - XFADE, XFADE);
    s.start(when);
    s.stop(when + d + 0.05);
    nextAt = when + d - XFADE;
  }

  function pump() {
    if (!started || !buf || !ctx) return;
    var now = ctx.currentTime;
    var guard = 0;
    while (nextAt < now + 2.5 && guard++ < 4) schedule(nextAt < now ? now + 0.05 : nextAt);
  }

  function rampTo(target, seconds) {
    var t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t);
    master.gain.linearRampToValueAtTime(Math.max(target, 0.0001), t + seconds);
  }

  function startMusic() {
    if (started) return;
    load();
    if (!ensureCtx()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (!buf) {
      var wait = window.setInterval(function () {
        if (buf) { window.clearInterval(wait); startMusic(); }
      }, 80);
      return;
    }
    started = true;
    muted = false;
    nextAt = ctx.currentTime + 0.08;
    rampTo(VOL, 1.1);
    pump();
    timer = window.setInterval(pump, 500);
    syncButton();
  }

  function setMuted(m) {
    muted = m;
    if (!started) {
      if (!m) startMusic();
      syncButton();
      return;
    }
    rampTo(m ? 0.0001 : VOL, m ? 0.4 : 0.7);
    syncButton();
  }

  var btn = document.getElementById('audio-toggle');
  function syncButton() {
    if (!btn) return;
    btn.classList.toggle('is-muted', muted || !started);
    btn.classList.toggle('is-idle', !started);
    btn.setAttribute('aria-pressed', muted || !started ? 'true' : 'false');
    btn.setAttribute('aria-label', started && !muted ? 'Mute music' : 'Play music');
  }
  syncButton();

  if (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!started) setMuted(false);
      else setMuted(!muted);
    });
  }

  function kick() {
    if (reduce) return;
    if (!started) startMusic();
    else if (ctx && ctx.state === 'suspended') ctx.resume();
    if (btn) btn.classList.remove('is-hinting');
  }

  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (btn && (e.target === btn || btn.contains(e.target))) return;
      kick();
    }, { passive: true });
  });
  window.addEventListener('scroll', function () { if (!started) kick(); }, { passive: true });

  // 1. try real autoplay on load
  (function armAutoplay() {
    if (reduce) return;
    load();
    if (!ensureCtx()) return;
    var p = ctx.resume();
    if (p && p.catch) p.catch(function () {});
    window.setTimeout(function () {
      if (ctx && ctx.state === 'running') startMusic();
    }, 150);
  })();

  // 4. still blocked and untouched after a few seconds: a quiet tap hint
  window.setTimeout(function () {
    if (!started && btn) {
      btn.classList.remove('is-idle');
      btn.classList.add('is-hinting');
    }
  }, 4200);

  window.__audio = function () {
    return {
      state: ctx && ctx.state,
      started: started, muted: muted,
      gain: master ? master.gain.value : null,
      time: ctx ? ctx.currentTime : null,
      buffer: !!buf, duration: buf ? buf.duration : null
    };
  };
})();
