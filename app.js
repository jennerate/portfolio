/* Jenny Gechen portfolio: Work (main site) and Play (retro desktop).
   Content lives in content.js; this file only handles behaviour. */
(function () {
  'use strict';
  var SITE = window.SITE;
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var root = $('#root'), panel = $('#panel');
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var state = { view: 'projects', redacted: true, mobile: false, playing: false };

  /* ---------- scale: everything is sized for a 1728px-wide window (16" MacBook) ---------- */
  function onResize() {
    var w = window.innerWidth, mob = w < 760;
    state.mobile = mob;
    // --u scales layout, --f scales text; on every desktop width text follows the same math as the layout
    var u = mob ? 1.1 : w / 1728;
    root.style.setProperty('--u', u.toFixed(4) + 'px');
    root.style.setProperty('--f', u.toFixed(4) + 'px');
    // Play is drawn in plain px, so it gets its own zoom factor (never shrinks below its designed size)
    root.style.setProperty('--ps', playScale().toFixed(4));
    root.classList.toggle('mob', mob);
  }
  function playScale() { return state.mobile ? 1 : Math.max(1, window.innerWidth / 1728); }
  window.addEventListener('resize', onResize);
  onResize();
  // only animate --u on later resizes, not on the first paint
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('ready'); }); });

  /* ---------- clock ---------- */
  function fmt(opts, locale) {
    try { return new Date().toLocaleTimeString(locale, Object.assign({ timeZone: 'America/Los_Angeles' }, opts)); }
    catch (e) { return new Date().toLocaleTimeString(); }
  }
  function tick() {
    $('#clock').textContent = fmt({ hour12: false }, 'en-GB');
    if (play.root) {
      var t = fmt({ hour: 'numeric', minute: '2-digit', second: '2-digit' }, 'en-US');
      $$('[data-rt-clock]', play.root).forEach(function (el) { el.textContent = t; });
    }
  }

  /* ---------- projects ---------- */
  var projectsEl = $('#projects');
  SITE.projects.forEach(function (p) {
    var art = document.createElement('article');
    art.style.paddingBottom = 'calc(64 * var(--u))';
    var stack = document.createElement('div');
    stack.style.cssText = 'display: flex; flex-direction: column; gap: calc(14 * var(--u))';
    p.media.forEach(function (m) {
      var shot = document.createElement('div');
      shot.className = 'shot' + (m.redacted ? ' lock' : '');
      if (m.redacted) {
        var pill = document.createElement('button');
        pill.className = 'pill shotpill';
        pill.dataset.act = 'lock';
        pill.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"></rect><path d="M5.2 7V5a2.8 2.8 0 015.6 0v2"></path></svg><span>Unredact</span>';
        shot.appendChild(pill);
      }
      var el;
      if (m.type === 'video') {
        el = document.createElement('video');
        el.src = m.src; el.autoplay = true; el.muted = true; el.loop = true; el.playsInline = true;
        el.setAttribute('playsinline', ''); el.setAttribute('aria-label', m.alt || '');
        el.preload = 'metadata';
      } else {
        el = document.createElement('img');
        el.src = m.src; el.alt = m.alt || ''; el.loading = 'lazy'; el.decoding = 'async';
      }
      shot.appendChild(el);
      stack.appendChild(shot);
    });
    art.appendChild(stack);
    var cap = document.createElement('div');
    cap.style.cssText = 'margin: 0; padding: calc(12 * var(--u)) 0 0; display: flex; flex-direction: column; gap: calc(4 * var(--u))';
    var t = document.createElement('div'); t.className = 'bit'; t.style.color = '#ffffff'; t.textContent = p.title;
    var b = document.createElement('p'); b.className = 'blurb'; b.style.cssText = 'margin: 0; color: rgba(240,240,240,.25)'; b.textContent = p.blurb;
    cap.appendChild(t); cap.appendChild(b); art.appendChild(cap);
    projectsEl.appendChild(art);
  });
  $$('[data-year], #year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  $('#linkedin').href = SITE.linkedin;

  /* ---------- nav ---------- */
  function setView(v) {
    state.view = v;
    $('#view-projects').hidden = v !== 'projects';
    $('#view-info').hidden = v !== 'info';
    $('#nav-projects').classList.toggle('on', v === 'projects');
    $('#nav-info').classList.toggle('on', v === 'info');
  }

  /* ---------- redaction + password ---------- */
  var gate = $('#gate'), gateForm = $('#gate-form'), gatePw = $('#gate-pw');
  function setRedacted(on) {
    state.redacted = on;
    root.classList.toggle('red', on);
    $$('.shotpill').forEach(function (p) { p.hidden = !on; });
    $('#lock-tip').textContent = on ? 'Unredact' : 'Redact';
    $('#lock-btn').setAttribute('aria-label', on ? 'Unredact' : 'Redact');
    $('#lock-btn .lock-closed').toggleAttribute('hidden', !on);
    $('#lock-btn .lock-open').toggleAttribute('hidden', on);
  }
  function openGate() { gate.hidden = false; gateForm.classList.remove('bad'); gatePw.value = ''; setTimeout(function () { try { gatePw.focus(); } catch (e) {} }, 60); }
  function closeGate() { gate.hidden = true; gateForm.classList.remove('bad'); }
  gateForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (gatePw.value.trim().toLowerCase() === String(SITE.password).toLowerCase()) { closeGate(); setRedacted(false); }
    else { gatePw.value = ''; gatePw.focus(); gateForm.classList.remove('bad'); void gateForm.offsetWidth; gateForm.classList.add('bad'); }
  });
  $('#gate-back').addEventListener('click', closeGate);
  gate.addEventListener('pointerdown', function (e) { if (e.target === gate) closeGate(); });

  /* ---------- copy email ---------- */
  function copyText(text) {
    try { if (navigator.clipboard) return navigator.clipboard.writeText(text); } catch (e) {}
    var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
  }
  var copyT, copyGateT;
  function copyEmail() {
    copyText(SITE.email);
    var btn = $('#copy-btn'); btn.classList.add('copied'); $('#copy-tip').textContent = 'Copied';
    clearTimeout(copyT); copyT = setTimeout(function () { btn.classList.remove('copied'); $('#copy-tip').textContent = 'Copy email'; }, 1600);
  }
  $('#gate-email').addEventListener('click', function () {
    copyText(SITE.email); var b = $('#gate-email'); b.textContent = 'Copied';
    clearTimeout(copyGateT); copyGateT = setTimeout(function () { b.textContent = 'Email me'; }, 1600);
  });

  /* ---------- clicks on Work ---------- */
  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.dataset.act;
    if (a === 'top') { setView('projects'); panel.scrollTop = 0; window.scrollTo(0, 0); root.scrollTop = 0; }
    else if (a === 'projects') setView('projects');
    else if (a === 'info') setView('info');
    else if (a === 'play') startPlay();
    else if (a === 'lock') { if (state.redacted) openGate(); else setRedacted(true); }
    else if (a === 'copy') copyEmail();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!gate.hidden) closeGate();
    else if (state.playing) stopPlay();
  });

  /* ---------- pixel reveal on images as they scroll into view ---------- */
  function pixelate(shot) {
    var media = shot.querySelector('img, video'); if (!media) return;
    var w = shot.clientWidth, h = shot.clientHeight; if (!w || !h) return;
    var cv = document.createElement('canvas'); cv.className = 'pxl'; cv.setAttribute('aria-hidden', 'true');
    var dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d'); ctx.fillStyle = '#161616'; ctx.fillRect(0, 0, cv.width, cv.height);
    shot.appendChild(cv);
    var small = document.createElement('canvas'), sctx = small.getContext('2d');
    var steps = [5, 9, 16, 28, 48, 84, 150], i = 0, tries = 0;
    function ready() { return media.tagName === 'VIDEO' ? media.readyState >= 2 : (media.complete && media.naturalWidth > 0); }
    function finish() { cv.classList.add('done'); setTimeout(function () { cv.remove(); }, 420); }
    function draw(cols) {
      var rows = Math.max(1, Math.round(cols * h / w)); small.width = cols; small.height = rows;
      sctx.drawImage(media, 0, 0, cols, rows); ctx.imageSmoothingEnabled = false; ctx.drawImage(small, 0, 0, cv.width, cv.height);
    }
    function step() {
      try { draw(steps[i]); } catch (e) { finish(); return; }
      i += 1; if (i < steps.length) setTimeout(step, i < 3 ? 150 : 95); else setTimeout(finish, 120);
    }
    function start() { if (ready()) step(); else if (tries++ < 60) setTimeout(start, 100); else finish(); }
    start();
  }
  function setupPixels() {
    if (reduceMotion || typeof IntersectionObserver === 'undefined') return;
    var nextPx = 0;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var el = en.target;
        if (!en.isIntersecting || el.dataset.px) return;
        el.dataset.px = '1'; io.unobserve(el);
        var now = performance.now(), wait = Math.max(0, nextPx - now); nextPx = now + wait + 150;
        setTimeout(function () { pixelate(el); }, wait);
      });
    }, { root: state.mobile ? null : panel, threshold: 0.15 });
    $$('.shot', panel).forEach(function (el) { if (!el.classList.contains('lock')) io.observe(el); });
  }

  /* ---------- Play: retro desktop ---------- */
  var play = { el: $('#play'), root: null };
  var playT;

  function startPlay() {
    if (state.playing) return;
    clearTimeout(playT);
    state.playing = true;
    play.el.innerHTML = '';
    play.el.appendChild($('#play-tpl').content.cloneNode(true));
    play.el.className = 'play in';
    play.el.hidden = false;
    Retro.mount(play.el.querySelector('#rt-root'));
    play.root = play.el;
    tick();
  }
  function stopPlay() {
    if (!state.playing || play.el.classList.contains('out')) return;
    play.el.className = 'play out';
    clearTimeout(playT);
    playT = setTimeout(function () {
      Retro.unmount(); play.el.hidden = true; play.el.innerHTML = ''; play.root = null; state.playing = false;
    }, 860);
  }

  var Retro = (function () {
    var R = {};
    var drawTools = ['pencil', 'brush', 'eraser', 'spray', 'line'];
    var flat = [];
    SITE.projects.forEach(function (p, pi) { p.media.forEach(function (m, mi) { flat.push({ pi: pi, mi: mi, m: m, p: p }); }); });

    function q(sel) { return R.root.querySelector(sel); }
    function qa(sel) { return Array.prototype.slice.call(R.root.querySelectorAll(sel)); }

    R.mount = function (rootEl) {
      R.root = rootEl; R.z = 10; R.tool = 'hand'; R.drag = null; R.drawing = null; R.carry = null; R.stickers = [];
      R.wins = {
        all: { x: 380, y: 70, z: 10, open: true },
        proj: { x: 300, y: 60, z: 1, open: false, pi: 0 },
        view: { x: 250, y: 44, z: 1, open: false, pi: 0, mi: 0 },
        scrap: { x: 330, y: 150, z: 1, open: false },
        info: { x: 760, y: 140, z: 1, open: false }
      };
      // All Work rows
      var tb = q('#rt-rows');
      flat.forEach(function (f, i) {
        var tr = document.createElement('tr'); tr.className = 'row';
        [String(flat.length - i).padStart(2, '0'), f.m.caption, f.p.name, f.p.year].forEach(function (v) {
          var td = document.createElement('td'); td.textContent = v; tr.appendChild(td);
        });
        tr.addEventListener('click', function () { openView(f.pi, f.mi); });
        tb.appendChild(tr);
      });
      q('#rt-count').textContent = flat.length + ' items';
      q('#rt-pcount').textContent = SITE.projects.length + ' projects';
      // Scrapbook
      var sb = q('#rt-scrap');
      q('#rt-scount').textContent = SITE.scrapbook.length + ' items';
      SITE.scrapbook.forEach(function (d, i) {
        var it = document.createElement('div'); it.className = 'scrapit'; it.title = 'Drag onto the desktop';
        var im = document.createElement('img'); im.src = d.src; im.alt = d.alt; im.draggable = false;
        var sp = document.createElement('span'); sp.textContent = d.file;
        it.appendChild(im); it.appendChild(sp);
        it.addEventListener('pointerdown', function (e) {
          e.preventDefault(); e.stopPropagation();
          R.carry = { i: i }; var p = rel(e); showGhost(d, p.x, p.y);
        });
        sb.appendChild(it);
      });
      qa('[data-email]').forEach(function (a) { a.href = 'mailto:' + SITE.email; a.textContent = SITE.email; });
      qa('[data-linkedin]').forEach(function (a) { a.href = SITE.linkedin; });
      qa('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
      // windows
      Object.keys(R.wins).forEach(function (k) {
        var w = q('[data-win="' + k + '"]');
        w.addEventListener('pointerdown', function () { front(k); });
        w.querySelector('.bar').addEventListener('pointerdown', function (e) {
          if (e.target.closest('button')) return;
          R.drag = { k: k, sx: e.clientX, sy: e.clientY, x: R.wins[k].x, y: R.wins[k].y };
        });
        w.querySelector('[data-close]').addEventListener('click', function () { setOpen(k, false); });
        applyWin(k);
      });
      q('#rt-prev').addEventListener('click', function () { stepView(-1); });
      q('#rt-next').addEventListener('click', function () { stepView(1); });
      // icons and header
      R.root.addEventListener('click', function (e) {
        var el = e.target.closest('[data-rt]'); if (!el) return;
        var a = el.dataset.rt;
        if (a.indexOf('open:') === 0) show(a.slice(5));
        else if (a === 'proto') openProto();
        else if (a === 'exit') stopPlay();
        else if (a === 'trash') clearAll();
      });
      // tools
      qa('[data-tool]').forEach(function (b) {
        b.addEventListener('click', function () {
          R.tool = b.dataset.tool;
          qa('[data-tool]').forEach(function (x) { x.classList.toggle('on', x === b); });
          R.root.classList.toggle('draw', drawTools.indexOf(R.tool) >= 0);
        });
      });
      // drawing
      R.canvas = q('#rt-canvas');
      q('#rt-desk').addEventListener('pointerdown', function (e) {
        if (drawTools.indexOf(R.tool) < 0) return;
        var a = pt(e); R.drawing = { a: a, start: a };
        if (R.tool !== 'line') stroke(a, a);
      });
      R.onMove = onMove; R.onUp = onUp;
      R.root.addEventListener('pointermove', onMove);
      R.root.addEventListener('pointerup', onUp);
      R.root.addEventListener('pointerleave', onUp);
      R.onResize = fit; window.addEventListener('resize', fit);
      setTimeout(fit, 60);
    };
    R.unmount = function () { if (R.onResize) window.removeEventListener('resize', R.onResize); R.root = null; };

    function applyWin(k) {
      var w = R.wins[k], el = q('[data-win="' + k + '"]');
      el.hidden = !w.open;
      el.style.left = w.x + 'px'; el.style.top = w.y + 'px'; el.style.zIndex = w.z;
      var icon = q('[data-icon="' + k + '"]'); if (icon) icon.classList.toggle('on', !!w.open);
    }
    function front(k) { if (R.wins[k].z === R.z) return; R.z += 1; R.wins[k].z = R.z; applyWin(k); }
    function setOpen(k, open) { R.wins[k].open = open; applyWin(k); if (!open && k === 'view') q('#rt-vmedia').innerHTML = ''; }
    function show(k) { R.z += 1; R.wins[k].open = true; R.wins[k].z = R.z; applyWin(k); }

    function mediaEl(m, opts) {
      var el;
      if (m.type === 'video') { el = document.createElement('video'); el.src = m.src; el.autoplay = true; el.muted = true; el.loop = true; el.setAttribute('playsinline', ''); }
      else { el = document.createElement('img'); el.src = m.src; el.alt = opts && opts.alt ? m.caption : ''; }
      return el;
    }
    function openProj(pi) {
      var p = SITE.projects[pi];
      q('#rt-pname').textContent = p.name; q('#rt-pitems').textContent = p.media.length + ' items';
      q('#rt-psurface').textContent = p.surface || ''; q('#rt-pdate').textContent = p.date || '';
      q('#rt-pdesc').textContent = p.playDesc || p.blurb; q('#rt-pdesc').hidden = false;
      var g = q('#rt-pgrid'); g.innerHTML = '';
      p.media.forEach(function (m, mi) {
        var b = document.createElement('button'); b.className = 'thumb'; b.setAttribute('aria-label', 'Open ' + m.file);
        var fr = document.createElement('div'); fr.className = 'frame'; fr.appendChild(mediaEl(m));
        var sp = document.createElement('span'); sp.textContent = m.file;
        b.appendChild(fr); b.appendChild(sp); b.addEventListener('click', function () { openView(pi, mi); });
        g.appendChild(b);
      });
      R.wins.proj.pi = pi; show('proj');
    }
    // Prototypes folder: every video across all projects, playing together in the project window
    function openProto() {
      var vids = flat.filter(function (f) { return f.m.type === 'video'; });
      q('#rt-pname').textContent = 'Prototypes'; q('#rt-pitems').textContent = vids.length + ' items';
      q('#rt-psurface').textContent = 'MP4 videos'; q('#rt-pdate').textContent = '';
      q('#rt-pdesc').textContent = ''; q('#rt-pdesc').hidden = true;
      var g = q('#rt-pgrid'); g.innerHTML = '';
      vids.forEach(function (f) {
        var b = document.createElement('button'); b.className = 'thumb'; b.setAttribute('aria-label', 'Open ' + f.m.file);
        var fr = document.createElement('div'); fr.className = 'frame'; fr.appendChild(mediaEl(f.m));
        var sp = document.createElement('span'); sp.textContent = f.m.file;
        b.appendChild(fr); b.appendChild(sp); b.addEventListener('click', function () { openView(f.pi, f.mi); });
        g.appendChild(b);
      });
      R.wins.proj.pi = -1; show('proj');
    }
    function renderView() {
      var v = R.wins.view, p = SITE.projects[v.pi], m = p.media[v.mi];
      q('#rt-vfile').textContent = m.file; q('#rt-vproject').textContent = p.name;
      q('#rt-vkind').textContent = m.type === 'video' ? 'MP4 video' : 'PNG image';
      var box = q('#rt-vmedia'); box.innerHTML = '';
      var el = mediaEl(m, { alt: true });
      el.style.cssText = 'display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border: 1px solid #000';
      box.appendChild(el);
      q('#rt-vcap').textContent = m.caption + ' — ' + String(v.mi + 1).padStart(2, '0') + ' / ' + String(p.media.length).padStart(2, '0');
      var fi = flatIndex();
      q('#rt-prev').disabled = fi <= 0; q('#rt-next').disabled = fi >= flat.length - 1;
    }
    function flatIndex() { var v = R.wins.view; for (var i = 0; i < flat.length; i++) if (flat[i].pi === v.pi && flat[i].mi === v.mi) return i; return 0; }
    function openView(pi, mi) { R.wins.view.pi = pi; R.wins.view.mi = mi; renderView(); show('view'); }
    function stepView(d) { var f = flat[flatIndex() + d]; if (!f) return; R.wins.view.pi = f.pi; R.wins.view.mi = f.mi; renderView(); }
    R.openProj = openProj;

    // Play is zoomed by --ps: pointer positions are in screen px, layout is in unzoomed px
    function S() { return playScale(); }
    function rel(e) { var r = R.root.getBoundingClientRect(), s = S(); return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; }
    function pt(e) { var p = rel(e); return { x: p.x, y: p.y - 26 }; }
    function fit() {
      var c = R.canvas, r = R.root; if (!c || !r) return;
      var w = r.clientWidth, h = r.clientHeight - 26, dpr = (window.devicePixelRatio || 1) * S(), keep = null;
      try { if (c.width) keep = c.toDataURL(); } catch (e) {}
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = w + 'px'; c.style.height = h + 'px';
      R.ctx = c.getContext('2d'); R.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (keep) { var im = new Image(); im.onload = function () { R.ctx.drawImage(im, 0, 0, w, h); }; im.src = keep; }
    }
    function stroke(a, b) {
      var t = R.tool, c = R.ctx; if (!c) return;
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      if (t === 'eraser') { c.globalCompositeOperation = 'destination-out'; c.lineWidth = 22; }
      else { c.strokeStyle = '#000'; c.lineWidth = t === 'brush' ? 7 : t === 'spray' ? 1 : 2; }
      if (t === 'spray') { c.fillStyle = '#000'; for (var i = 0; i < 26; i++) { var ang = Math.random() * 6.283, rr = Math.random() * 14; c.fillRect(b.x + Math.cos(ang) * rr, b.y + Math.sin(ang) * rr, 1.2, 1.2); } }
      else { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
      c.restore();
    }
    function clearAll() {
      var c = R.canvas; if (c && R.ctx) { R.ctx.save(); R.ctx.setTransform(1, 0, 0, 1, 0, 0); R.ctx.clearRect(0, 0, c.width, c.height); R.ctx.restore(); }
      R.stickers.forEach(function (s) { s.el.remove(); }); R.stickers = [];
    }

    /* stickers */
    function showGhost(d, x, y) {
      var g = q('#rt-ghost'); g.src = d.src; g.hidden = false;
      g.style.width = d.w + 'px'; g.style.transform = 'translate(-50%, -50%) rotate(' + d.r + 'deg) scale(1.04)';
      moveGhost(x, y);
    }
    function moveGhost(x, y) { var g = q('#rt-ghost'); g.style.left = x + 'px'; g.style.top = y + 'px'; }
    function addSticker(d, x, y) {
      var el = document.createElement('img'); el.className = 'stk'; el.src = d.src; el.alt = d.alt; el.draggable = false;
      el.style.width = d.w + 'px'; el.style.transform = 'translate(-50%, -50%) rotate(' + d.r + 'deg)';
      var s = { el: el, x: x, y: y };
      placeSticker(s);
      el.addEventListener('pointerdown', function (e) {
        e.preventDefault(); e.stopPropagation();
        q('#rt-stickers').appendChild(el); // bring to top
        R.drag = { k: 'stk', s: s, sx: e.clientX, sy: e.clientY, x: s.x, y: s.y };
      });
      q('#rt-stickers').appendChild(el); R.stickers.push(s);
    }
    function placeSticker(s) { s.el.style.left = s.x + 'px'; s.el.style.top = s.y + 'px'; }
    function inside(el, e) { if (!el) return false; var r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; }
    function overTrash(e) { return inside(q('#rt-trash'), e); }
    function hot(e) { q('#rt-trash').classList.toggle('on', overTrash(e)); }

    function onMove(e) {
      if (!R.root) return;
      if (R.carry || R.drag) hot(e);
      if (R.carry) { var p = rel(e); moveGhost(p.x, p.y); return; }
      if (R.drag && R.drag.k === 'stk') { var d = R.drag; d.s.x = d.x + (e.clientX - d.sx) / S(); d.s.y = d.y + (e.clientY - d.sy) / S(); placeSticker(d.s); return; }
      if (R.drag) {
        var dr = R.drag, s = S(), rw = R.root.clientWidth, rh = R.root.clientHeight, w = R.wins[dr.k];
        w.x = Math.max(-300, Math.min(rw - 80, dr.x + (e.clientX - dr.sx) / s));
        w.y = Math.max(26, Math.min(rh - 30, dr.y + (e.clientY - dr.sy) / s));
        applyWin(dr.k);
      } else if (R.drawing && R.tool !== 'line') {
        var b = pt(e); stroke(R.drawing.a, b); R.drawing.a = b;
      }
    }
    function onUp(e) {
      if (!R.root) return;
      var bin = e.type === 'pointerup' && overTrash(e);
      q('#rt-trash').classList.remove('on');
      if (bin && R.drag && !R.carry) {
        if (R.drag.k === 'stk') { var s = R.drag.s; s.el.remove(); R.stickers = R.stickers.filter(function (x) { return x !== s; }); }
        else setOpen(R.drag.k, false);
      }
      if (R.carry) {
        var d = SITE.scrapbook[R.carry.i]; R.carry = null;
        var g = q('#rt-ghost'); g.hidden = true;
        var inScrap = inside(q('[data-win="scrap"]'), e);
        if (!inScrap && !bin && e.type === 'pointerup') { var p = rel(e); addSticker(d, p.x, p.y); }
      }
      if (R.drawing && R.tool === 'line' && e.type === 'pointerup') stroke(R.drawing.start, pt(e));
      R.drag = null; R.drawing = null;
    }
    return R;
  })();

  /* ---------- start ---------- */
  setRedacted(true);
  tick(); setInterval(tick, 1000);
  setTimeout(setupPixels, 80);
})();
