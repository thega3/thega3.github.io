(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.76, 0, .24, 1)';
  const DUR = 950;
  const name = f => [...f.a, ...f.b].join(' ');
  const poster = f => `media/posters/${f.id}.jpg`;
  const loop = f => `media/loops/${f.id}.mp4`;
  const link = f => `#film/${f.id}`;
  const linked = () => { const m = /^#film\/([\w-]+)$/.exec(location.hash); return m && FILMS.find(f => f.id === m[1]); };
  const ofStyle = Object.fromEntries(STYLES.map(([key]) => [key, FILMS.filter(f => f.style === key)]));
  // the wheel: Home (the opening clip and the films picked for it), then every style in full
  const groups = [['home', 'Home', HOME.map(id => FILMS.find(f => f.id === id))], ...STYLES.map(([key, label]) => [key, label, ofStyle[key]])];
  const wheel = [INTRO, ...groups.flatMap(([, , films]) => films)];
  const groupAt = [null, ...groups.flatMap(g => g[2].map(() => g))];
  const pad = n => String(n).padStart(2, '0');
  const mod = (n, m) => (n % m + m) % m;
  const play = v => { if (!calm.matches) v.play().catch(() => {}); };
  const root = document.documentElement.style;

  /* ---------- wheel ---------- */
  const reel = $('#view-reel'), screen = $('.screen'), bg = $('.bg'), frame = $('.frame'), hold = $('.hold');
  const titleL = $('.title-l'), titleR = $('.title-r'), peekP = $('.peek-prev'), peekN = $('.peek-next');
  const ticks = $('.ticks'), fill = $('.fill'), tc = $('.tc'), auto = $('.auto');
  let cur = -1, busy = false, view = '', scrubbing = false;

  // one layer per film, made the first time it is needed
  const layers = wheel.map(f => ({ f, box: null, video: null, raw: null, img: null }));
  function layer(i) {
    const L = layers[mod(i, wheel.length)];
    if (L.box) return L;
    const clip = (src, img, cls) => { const v = el('video', cls); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', poster: img, src }); return v; };
    L.box = el('span', 'layer');
    L.video = clip(loop(L.f), poster(L.f), '');
    L.box.append(L.video);
    if (L.f.raw) { L.raw = clip(`media/loops/${L.f.id}-raw.mp4`, `media/posters/${L.f.id}-raw.jpg`, 'raw'); L.box.append(L.raw); }
    L.img = new Image(); L.img.src = poster(L.f);
    return L;
  }

  const wipe = (node, dir) => node.animate(
    [{ clipPath: dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }],
    { duration: DUR, easing: EASE, fill: 'backwards' });
  const drift = (node, from, to) => node.animate([{ transform: `translateY(${from}%)` }, { transform: `translateY(${to}%)` }], { duration: DUR, easing: EASE });

  function swap(box, node, dir) {
    const old = [...box.children];
    box.append(node);
    if (!dir) { old.forEach(o => o.remove()); return; }
    old.forEach(o => drift(o, 0, -14 * dir));
    wipe(node, dir).finished.catch(() => {}).then(() => old.forEach(o => { if (o !== box.lastElementChild) o.remove(); }));
  }

  function roll(box, text, dir) {
    const old = [...box.children], now = el('span', '', text);
    box.append(now);
    if (!dir) { old.forEach(o => o.remove()); return; }
    const o = { duration: DUR * .8, easing: EASE, fill: 'both' };
    now.animate([{ transform: `translateY(${110 * dir}%)` }, { transform: 'none' }], o);
    old.forEach(s => s.animate([{ transform: 'none' }, { transform: `translateY(${-110 * dir}%)` }], o).finished.catch(() => {}).then(() => s.remove()));
  }

  function title(box, lines, dir, was) {
    const old = [...box.children], now = el('div');
    lines.forEach(t => { const l = el('span', 'line'); l.append(el('span', '', t)); now.append(l); });
    box.append(now);
    if (!dir) { old.forEach(o => o.remove()); return; }
    $$('.line > span', now).forEach((s, i) => s.animate([{ transform: `translateY(${108 * dir}%)` }, { transform: 'none' }], { duration: DUR, delay: i * 60, easing: EASE, fill: 'both' }));
    old.forEach(o => {
      o.classList.add('ghost'); o.style.setProperty('--was', was);
      const all = $$('.line > span', o).map((s, i) => s.animate([{ transform: 'none' }, { transform: `translateY(${-108 * dir}%)` }], { duration: DUR, delay: i * 60, easing: EASE, fill: 'both' }).finished.catch(() => {}));
      Promise.all(all).then(() => o.remove());
    });
  }

  function show(i, dir) {
    i = mod(i, wheel.length);
    if (i === cur || busy) return;
    if (calm.matches) dir = 0;
    const g = groupAt[i], intro = !g;
    const was = cur < 0 ? '' : wheel[cur].accent, last = cur < 0 ? null : layer(cur), f = wheel[i], L = layer(i);
    const prev = wheel[mod(i - 1, wheel.length)], next = wheel[mod(i + 1, wheel.length)];
    cur = i;
    root.setProperty('--accent', f.accent);
    reel.classList.toggle('morph', !!dir); reel.classList.toggle('intro', intro);

    if (L.video.readyState) L.video.currentTime = 0;
    swap(screen, L.box, dir);
    const c = el('canvas'); swap(bg, c, dir); paint(true);
    const pi = new Image(); pi.src = poster(prev); pi.alt = ''; swap(peekP, pi, dir);
    const ni = new Image(); ni.src = poster(next); ni.alt = ''; swap(peekN, ni, dir);
    if (view === 'reel') play(L.video);
    if (last) setTimeout(() => { if (layers[cur] !== last) last.video.pause(); }, DUR);

    title(titleL, f.a, dir, was); title(titleR, f.b, dir, was);
    const text = { kind: f.kind, time: f.time, no: intro ? '' : pad(g[2].indexOf(f) + 1) + '.', total: intro ? '' : '/' + pad(g[2].length), client: f.client, chipL: `${intro ? '4:3' : f.wide ? '16:9' : '9:16'}  ${f.size}`, chipR: `${f.fps} fps` };
    $$('.roll', reel).forEach(r => roll(r, text[r.dataset.k], dir));
    frame.setAttribute('aria-label', intro ? 'Showreel' : `Play ${name(f)}`);
    frame.setAttribute('aria-disabled', intro); frame.tabIndex = intro ? -1 : 0;

    hold.hidden = !f.raw; hold.classList.remove('on');
    if (L.raw) L.raw.classList.remove('on');

    $('.r-prev').textContent = name(prev); $('.r-next').textContent = name(next);
    const now = $('.r-now'); now.textContent = ''; now.append(el('b', '', intro ? f.kind : g[1]), intro ? f.year : name(f));
    markStyle(intro ? 'home' : g[0]);
    if (dir) {
      const w = ticks.clientWidth;
      $$('.names > *').forEach(n => n.animate([{ transform: `translateX(${w * .16 * dir}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: DUR * .8, easing: EASE }));
      ticks.animate([{ backgroundPosition: `${w * .125 * dir}px 100%` }, { backgroundPosition: '0 100%' }], { duration: DUR, easing: EASE });
      busy = true; setTimeout(() => { busy = false; }, DUR);
    }
    layer(i + 1); layer(i - 1);
    setTimeout(tidy, DUR * 2);
  }
  // only the film on screen and its two neighbours keep a video loaded
  function tidy() {
    layers.forEach((L, i) => {
      const gap = Math.min(mod(i - cur, wheel.length), mod(cur - i, wheel.length));
      if (gap < 2 || !L.box || L.box.isConnected) return;
      [L.video, L.raw].forEach(v => { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } });
      L.box = L.video = L.raw = L.img = null;
    });
  }

  /* Home and the styles: jump to the start of one */
  const styleBar = $('.styles');
  groups.forEach(g => {
    const [key, label, films] = g, b = el('button', '', label); b.type = 'button'; b.dataset.style = key; b.append(el('sup', '', films.length));
    b.addEventListener('click', () => { const to = key === 'home' ? 0 : groupAt.indexOf(g); if (key === 'home' || groupAt[cur] !== g) show(to, to > cur ? 1 : -1); });
    styleBar.append(b);
  });
  const toGrades = el('a', 'narrow-only', 'Before / After'); toGrades.href = '#before-after'; toGrades.append(el('sup', '', GRADES.length)); styleBar.append(toGrades);
  const toPhotos = el('a', '', 'Photos'); toPhotos.href = '#photos'; toPhotos.append(el('sup', '', PHOTOS.length)); styleBar.append(toPhotos);
  const toGrid = el('a', '', 'Grid view'); toGrid.href = '#grid'; toGrid.append(el('sup', '', FILMS.length)); styleBar.append(toGrid);
  function markStyle(key) {
    $$('button', styleBar).forEach(b => {
      const on = b.dataset.style === key; b.setAttribute('aria-pressed', on);
      if (on) styleBar.scrollTo({ left: b.offsetLeft - (styleBar.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
    });
  }
  const step = d => show(cur + d, d);

  // the backdrop is the same clip, drawn from the frame's own video so both stay in step
  let drawn = -1;
  function paint(force) {
    const c = bg.lastElementChild, L = layers[cur]; if (!c || !L) return;
    const v = L.video, live = v.readyState >= 2, src = live ? v : L.img, sw = live ? v.videoWidth : L.img.naturalWidth, sh = live ? v.videoHeight : L.img.naturalHeight;
    if (!sw || (!force && live && v.currentTime === drawn)) return;
    drawn = live ? v.currentTime : -1;
    const ratio = innerWidth / innerHeight, w = Math.min(sw, sh * ratio), h = w / ratio;
    const cw = Math.round(Math.min(720, innerWidth)), ch = Math.round(cw / ratio);
    if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
    // the opening clip cuts every other frame: blend it so the whole screen doesn't flicker
    const x = c.getContext('2d'); x.globalAlpha = wheel[cur] === INTRO && !force ? .08 : 1;
    x.drawImage(src, (sw - w) / 2, (sh - h) * .36, w, h, 0, 0, cw, ch);
  }

  // keep the S-Log3 clip on the same frame as the graded one
  let fixed = 0;
  const follow = (a, b) => {
    const now = performance.now();
    if (a.readyState > 1 && !a.seeking && !b.seeking && now - fixed > 350 && Math.abs(a.currentTime - b.currentTime) > .03) { a.currentTime = b.currentTime + (b.paused ? 0 : .02); fixed = now; }
    if (b.paused !== a.paused) b.paused ? a.pause() : play(a);
  };

  function tick() {
    requestAnimationFrame(tick);
    if (view === 'before-after') onScreen.forEach(c => { if (c.video.currentTime !== c.drawn) drawPair(c); });
    if (view !== 'reel' || cur < 0 || player.open) return;
    const L = layers[cur], v = L.video, t = v.currentTime, d = v.duration || 1;
    paint();
    if (L.raw) follow(L.raw, v);
    tc.textContent = `00:${pad(Math.floor(t / 60))}:${pad(Math.floor(t % 60))}:${pad(Math.floor(t % 1 * 25))}`;
    fill.style.transform = `scaleX(${Math.min(1, t / d)})`;
    if (auto.ariaPressed === 'true' && !busy && !scrubbing && d - t < .12 && v.readyState > 1) step(1);
  }

  /* wheel, swipe, keys */
  let lastT = 0, lastD = 0;
  reel.addEventListener('wheel', e => {
    e.preventDefault();
    const raw = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, a = Math.abs(raw), t = performance.now();
    // a trackpad keeps sending ever smaller deltas after the fingers lift: only a new push counts
    const fresh = t - lastT > 140 || a > lastD * 1.5 + 6 || (a >= 60 && a === lastD) || e.deltaMode === 1;
    lastT = t; lastD = a;
    if (!busy && fresh && a > 3) step(Math.sign(raw));
  }, { passive: false });

  let down = null, swiped = false;
  reel.addEventListener('pointerdown', e => { swiped = false; if (e.pointerType !== 'mouse' && !e.target.closest('.tc, .hold, .styles')) down = { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', e => {
    if (!down) return;
    const dx = down.x - e.clientX, dy = down.y - e.clientY, d = Math.abs(dy) > Math.abs(dx) ? dy : dx; down = null;
    if (Math.abs(d) > 36) { swiped = true; step(Math.sign(d)); }
  });
  addEventListener('pointercancel', () => { down = null; });

  addEventListener('keydown', e => {
    if (view !== 'reel' || player.open || e.metaKey || e.ctrlKey || e.altKey) return;
    const d = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (d) { e.preventDefault(); step(d); }
  });

  frame.addEventListener('mousedown', e => { if (!groupAt[cur]) e.preventDefault(); });
  frame.addEventListener('click', () => { if (swiped || busy) return; const g = groupAt[cur]; if (g) openFilm(g[2], g[2].indexOf(wheel[cur])); });
  $('.r-prev').addEventListener('click', () => step(-1));
  $('.r-next').addEventListener('click', () => step(1));
  auto.addEventListener('click', () => { auto.setAttribute('aria-pressed', auto.getAttribute('aria-pressed') !== 'true'); });

  const seeRaw = on => { const L = layers[cur]; hold.classList.toggle('on', on); if (L && L.raw) L.raw.classList.toggle('on', on); };
  hold.addEventListener('pointerdown', e => { seeRaw(true); hold.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => hold.addEventListener(n, () => seeRaw(false)));
  hold.addEventListener('click', e => { if (e.detail === 0) seeRaw(!hold.classList.contains('on')); });
  hold.addEventListener('contextmenu', e => e.preventDefault());

  tc.addEventListener('pointerdown', e => {
    const v = layers[cur].video, x = e.clientX, t = v.currentTime; tc.setPointerCapture(e.pointerId); scrubbing = true; v.pause();
    const move = m => { v.currentTime = mod(t + (m.clientX - x) * .02, v.duration || 1); };
    const end = () => { tc.removeEventListener('pointermove', move); scrubbing = false; if (view === 'reel') play(v); };
    tc.addEventListener('pointermove', move); tc.addEventListener('lostpointercapture', end, { once: true });
  });

  /* ---------- films and photos: one section per style, with filters ---------- */
  function gallery(page, styles, items, noun, card) {
    const sections = $('.sections', page), filters = $('.filters', page), count = $('.count', page), of = key => key === 'all' ? items : items.filter(x => x.style === key);
    styles.forEach(([key, label]) => {
      const sec = el('section', 'style'), h = el('h2', '', label), g = el('div', 'grid');
      sec.dataset.style = key; sec.setAttribute('aria-label', label);
      h.append(el('sup', '', of(key).length)); g.append(...of(key).map(card)); sec.append(h, g); sections.append(sec);
    });
    const total = n => { count.textContent = `${n} ${noun}`; };
    [['all', 'All'], ...styles].forEach(([key, label], n) => {
      const b = el('button', '', label); b.type = 'button'; b.append(el('sup', '', of(key).length)); b.setAttribute('aria-pressed', n === 0);
      b.addEventListener('click', () => {
        $$('button', filters).forEach(o => o.setAttribute('aria-pressed', o === b));
        $$('.style', sections).forEach(x => { x.hidden = key !== 'all' && x.dataset.style !== key; });
        sections.classList.toggle('one', key !== 'all'); total(of(key).length); scrollTo(0, 0);
      });
      filters.append(b);
    });
    total(items.length);
  }
  function frameCard(src, label, title, info, href) {
    const c = el('article', 'card'), b = el(href ? 'a' : 'button', 'shot-btn'), img = new Image(), p = el('p');
    if (href) b.href = href; else b.type = 'button';
    b.setAttribute('aria-label', label);
    img.loading = 'lazy'; img.alt = ''; img.width = 562; img.height = 1000; img.src = src;
    b.append(img, ...['tl', 'tr', 'bl', 'br'].map(k => el('i', 'c ' + k)));
    p.append(...info.map(t => el('span', '', t))); c.append(b, p, el('h3', '', title));
    return [c, b, img];
  }
  gallery($('#view-grid'), STYLES, FILMS, 'films', f => {
    const [c, b, img] = frameCard(poster(f), `Play ${name(f)}`, name(f), [f.kind, f.time], link(f));
    b.dataset.accent = f.accent;
    let v = null;
    const on = () => { if (v || calm.matches) return; v = el('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: loop(f), poster: poster(f) }); img.after(v); play(v); };
    const off = () => { if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); v = null; } };
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); });
    b.addEventListener('pointerleave', off);
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) on(); });
    b.addEventListener('blur', off);
    b.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); off(); const same = ofStyle[f.style]; openFilm(same, same.indexOf(f)); });
    return c;
  });
  gallery($('#view-photos'), PHOTO_STYLES, PHOTOS, 'photos', f => {
    const [c, b] = frameCard(`media/photos/thumb/${f.id}.jpg`, `Open photo: ${f.name}`, f.name, [f.client]);
    b.dataset.photo = f.id; b.addEventListener('click', () => openPhoto(PHOTOS.indexOf(f)));
    return c;
  });

  /* ---------- the Back button closes an open film or photo instead of leaving the site ---------- */
  const isOver = () => !!(history.state && history.state.over);
  if (isOver()) history.replaceState(null, '');
  function openOver(dialog, url) { dialog.showModal(); history.pushState({ over: true }, '', url); }
  function backCloses(dialog) {
    addEventListener('popstate', () => { if (dialog.open && !isOver()) dialog.close(); });
    // closed with the button or Esc: drop the extra step, so the next Back works as usual
    dialog.addEventListener('close', () => { if (!dialog.open && isOver()) history.back(); });
  }

  /* ---------- photo viewer: the whole picture, uncropped ---------- */
  const viewer = $('.viewer'), vImg = $('.v-img');
  let shot = 0;
  backCloses(viewer);
  function photo(i) {
    shot = mod(i, PHOTOS.length); const f = PHOTOS[shot], src = p => `media/photos/full/${p.id}.jpg`;
    vImg.removeAttribute('src'); [vImg.width, vImg.height] = f.size; vImg.alt = f.alt; vImg.src = src(f);
    $('.v-name').textContent = f.name; $('.v-client').textContent = f.client; $('.v-at').textContent = `${shot + 1} / ${PHOTOS.length}`;
    [shot + 1, shot - 1].forEach(n => { new Image().src = src(PHOTOS[mod(n, PHOTOS.length)]); });
  }
  function openPhoto(i) { reticle.classList.remove('live'); openOver(viewer); photo(i); $('.v-next').focus({ focusVisible: false }); }
  $('.v-prev').addEventListener('click', () => photo(shot - 1));
  $('.v-next').addEventListener('click', () => photo(shot + 1));
  $('.v-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); photo(shot + d); }
  });
  // swipe on a phone, click on a computer; a click beside the picture closes it
  let from = null, slid = false;
  viewer.addEventListener('pointerdown', e => { slid = false; from = e.pointerType === 'mouse' || !e.isPrimary ? null : { x: e.clientX, y: e.clientY }; });
  viewer.addEventListener('pointerup', e => {
    if (!from) return;
    const dx = from.x - e.clientX, dy = from.y - e.clientY; from = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) { slid = true; photo(shot + Math.sign(dx)); }
  });
  viewer.addEventListener('pointercancel', () => { from = null; });
  viewer.addEventListener('click', e => { if (slid) return; if (e.target === vImg) photo(shot + 1); else if (e.target.closest('.v-bar') === null) viewer.close(); });

  /* ---------- player ---------- */
  const player = $('.player'), pv = $('.p-video'), seek = $('.p-seek'), pPlay = $('.p-play'), pMute = $('.p-mute');
  const fail = $('.p-fail');
  let list = [], at = 0, hushed = false; // hushed: the browser refused sound, the visitor did not ask for silence
  backCloses(player);
  const mmss = s => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
  function load(i) {
    at = mod(i, list.length); const f = list[at];
    if (isOver()) history.replaceState(history.state, '', link(f));
    player.classList.toggle('wide', !!f.wide); player.style.setProperty('--accent', f.accent); player.setAttribute('aria-label', name(f));
    [['.p-l', f.a], ['.p-r', f.b]].forEach(([s, lines]) => { const n = $(s); n.textContent = ''; lines.forEach(t => n.append(el('span', '', t))); });
    fail.hidden = true; if (hushed) { hushed = false; pv.muted = false; }
    sound(); // a new src drops a volumechange that is still waiting
    pv.poster = poster(f); pv.src = `media/films/${f.id}.mp4`; seek.value = 0; seek.style.setProperty('--v', '0%');
    $('.p-time').textContent = '0:00'; $('.p-dur').textContent = f.time;
    pv.play().catch(err => { if (err.name === 'NotAllowedError') { hushed = pv.muted = true; pv.play().catch(() => {}); } });
  }
  function openFilm(films, i, here) { list = films; layers.forEach(L => L.video && L.video.pause()); reticle.classList.remove('live'); if (here) { history.replaceState({ over: true }, ''); if (!player.open) player.showModal(); } else openOver(player, link(films[i])); load(i); $('.p-play').focus({ focusVisible: false }); }
  // the film did not load, or stopped loading halfway: say so, and pick up from the same moment
  function retry() { const t = pv.currentTime; load(at); if (t) pv.addEventListener('loadedmetadata', () => { pv.currentTime = t; }, { once: true }); }
  pv.addEventListener('error', () => { if (pv.getAttribute('src')) { fail.hidden = false; pPlay.textContent = 'Play'; } });
  $('.p-retry').addEventListener('click', () => { retry(); pPlay.focus({ focusVisible: false }); });
  const toggle = () => { if (pv.error) return retry(); pv.paused ? pv.play().catch(() => {}) : pv.pause(); };
  pv.addEventListener('click', toggle); pPlay.addEventListener('click', toggle);
  ['play', 'pause', 'ended'].forEach(n => pv.addEventListener(n, () => { pPlay.textContent = pv.ended ? 'Replay' : pv.paused ? 'Play' : 'Pause'; }));
  function sound() { pMute.textContent = pv.muted ? 'Unmute' : 'Mute'; player.classList.toggle('quiet', pv.muted); }
  pv.addEventListener('volumechange', sound);
  pMute.addEventListener('click', () => { hushed = false; pv.muted = !pv.muted; });
  pv.addEventListener('loadedmetadata', () => { $('.p-dur').textContent = mmss(pv.duration); });
  let dragging = false;
  const showAt = r => seek.style.setProperty('--v', r * 100 + '%');
  pv.addEventListener('timeupdate', () => { if (dragging || !pv.duration) return; const r = pv.currentTime / pv.duration; seek.value = r * 1000; showAt(r); $('.p-time').textContent = mmss(pv.currentTime); });
  seek.addEventListener('input', () => { dragging = true; const r = seek.value / 1000; showAt(r); if (pv.duration) { pv.currentTime = r * pv.duration; $('.p-time').textContent = mmss(r * pv.duration); } });
  seek.addEventListener('change', () => { dragging = false; });
  $('.p-prev').addEventListener('click', () => load(at - 1));
  $('.p-next').addEventListener('click', () => load(at + 1));
  $('.p-close').addEventListener('click', () => player.close());
  player.addEventListener('close', () => { if (player.open) return; pv.pause(); pv.removeAttribute('src'); pv.load(); resume(); });
  player.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const onButton = e.target.closest('button');
    const act = { ArrowRight: () => { pv.currentTime += 5; }, ArrowLeft: () => { pv.currentTime -= 5; }, ArrowDown: () => load(at + 1), ArrowUp: () => load(at - 1), m: () => { hushed = false; pv.muted = !pv.muted; }, ' ': onButton ? null : toggle }[e.key];
    if (act) { e.preventDefault(); act(); }
  });

  /* ---------- before and after ---------- */
  // each file holds the raw picture and the final one side by side; a canvas joins them at the line, so they can never drift apart
  const onScreen = new Set(), pairOf = new Map();
  function drawPair(c) {
    const { video: v, img, x, cut } = c, live = v.readyState > 1 && v.videoWidth, src = live ? v : img;
    const w = (live ? v.videoWidth : img.naturalWidth) / 2, h = live ? v.videoHeight : img.naturalHeight, W = x.canvas.width, H = x.canvas.height, at = Math.round(W * cut);
    if (!w) return;
    if (at < W) x.drawImage(src, w + w * at / W, 0, w - w * at / W, h, at, 0, W - at, H);
    if (at > 0) x.drawImage(src, 0, 0, w * at / W, h, 0, 0, at, H);
    c.drawn = live ? v.currentTime : -1;
  }
  function setCut(c, cut) {
    c.cut = Math.min(1, Math.max(0, cut)); c.box.style.setProperty('--p', c.cut * 100 + '%'); c.range.value = Math.round(c.cut * 100);
    c.box.classList.toggle('no-a', c.cut < .24); c.box.classList.toggle('no-b', c.cut > .76); drawPair(c);
  }
  function glide(c, to, ms) {
    const from = c.cut, t0 = performance.now(), id = c.glide = {};
    if (calm.matches) return setCut(c, to);
    const move = now => { if (c.glide !== id) return; const t = Math.min(1, Math.max(0, (now - t0) / ms)); setCut(c, from + (to - from) * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)); if (t < 1) requestAnimationFrame(move); };
    requestAnimationFrame(move);
  }
  const wall = $('.ba');
  GRADES.forEach(g => {
    const card = el('article', 'card'), box = el('div', 'compare'), canvas = el('canvas'), video = el('video'), img = new Image(), range = el('input'), p = el('p');
    canvas.width = 720; canvas.height = 1280;
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'none' }); video.setAttribute('aria-hidden', 'true');
    Object.assign(range, { type: 'range', min: 0, max: 100, step: 5 }); range.setAttribute('aria-label', `${g.name}: how much of the flat picture is shown`);
    box.append(video, canvas, el('span', 'tag tag-a', g.flat ? 'S-Log look' : 'Before'), el('span', 'tag tag-b', 'After'), el('span', 'split'), range, ...['tl', 'tr', 'bl', 'br'].map(k => el('i', 'c ' + k)));
    p.append(el('span', '', g.client)); card.append(box, p, el('h3', '', g.name)); wall.append(card);
    const c = { g, box, video, img, range, x: canvas.getContext('2d', { alpha: false }), cut: 1, drawn: -1, glide: null, met: false };
    setCut(c, calm.matches ? .5 : 1); pairOf.set(box, c);
    img.onload = () => drawPair(c);
    range.addEventListener('input', () => { c.glide = null; setCut(c, range.value / 100); });
    // a mouse moves the line at once; a finger has to move sideways first, so the page still scrolls
    const at = e => { const r = box.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
    let start = null, held = false;
    box.addEventListener('pointerdown', e => {
      if (e.button || !e.isPrimary) return;
      start = { x: e.clientX, y: e.clientY }; held = e.pointerType === 'mouse'; box.setPointerCapture(e.pointerId);
      if (held) { e.preventDefault(); c.glide = null; setCut(c, at(e)); }
    });
    box.addEventListener('pointermove', e => {
      if (!start) return;
      const dx = Math.abs(e.clientX - start.x), dy = Math.abs(e.clientY - start.y);
      if (!held && dx > 5 && dx > dy) held = true;
      if (held) { c.glide = null; setCut(c, at(e)); }
    });
    box.addEventListener('pointerup', e => { if (start && !held && Math.abs(e.clientY - start.y) < 6) glide(c, at(e), 350); start = null; held = false; });
    ['pointercancel', 'lostpointercapture'].forEach(n => box.addEventListener(n, () => { start = null; held = false; }));
  });
  const near = new IntersectionObserver(es => es.forEach(e => {
    const c = pairOf.get(e.target), { video, img, g } = c;
    if (!e.isIntersecting) { onScreen.delete(c); video.pause(); return; }
    onScreen.add(c);
    if (!img.src) img.src = `media/grades/${g.id}.jpg`;
    if (!calm.matches) { if (!video.src) video.src = `media/grades/${g.id}.mp4`; play(video); }
  }), { rootMargin: '160px 0px' });
  // the first time a frame is really in view, the grade wipes in to the middle
  const meet = new IntersectionObserver(es => es.forEach(e => {
    const c = pairOf.get(e.target); if (!e.isIntersecting || c.met) return;
    c.met = true; meet.unobserve(e.target); setTimeout(() => { if (c.cut === 1 && !c.glide) glide(c, .5, 1300); }, 350);
  }), { threshold: .35 });
  pairOf.forEach((c, box) => { near.observe(box); meet.observe(box); });

  const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { if (!v.src) v.src = v.dataset.src; play(v); } else v.pause();
  }), { rootMargin: '120px' });
  $$('video[data-src]').forEach(v => seen.observe(v));

  /* ---------- reticle ---------- */
  const reticle = $('.reticle'), discText = $('.disc b');
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const t = e.target.closest ? e.target : document.body, still = t.closest('.frame[aria-disabled=true]'), film = still ? null : t.closest('.frame, .shot-btn');
    reticle.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    reticle.classList.toggle('open', !!film); if (film) { reticle.classList.toggle('photo', !!film.dataset.photo); discText.textContent = film.dataset.photo ? 'View' : 'Play film'; }
    reticle.classList.toggle('live', !!film || !!still || (!!t.closest('.reel') && !t.closest('a, button, .tc')));
    if (film && film.dataset.accent) reticle.style.setProperty('--accent', film.dataset.accent); else reticle.style.removeProperty('--accent');
  });
  document.documentElement.addEventListener('pointerleave', () => reticle.classList.remove('live'));

  // on a phone the Gmail button opens the mail app instead of Gmail's website
  const gmail = $('[data-mailto]'); if (matchMedia('(hover: none)').matches) { gmail.href = gmail.dataset.mailto; gmail.removeAttribute('target'); }

  /* ---------- the menu on a phone ---------- */
  const menu = $('.menu'), nav = $('#nav'), pages = $('main');
  const menuOpen = () => document.body.classList.contains('menu-open');
  // the open menu is one step in the history too, so Back closes it
  function openMenu(on, moved) {
    if (on === menuOpen()) return;
    document.body.classList.toggle('menu-open', on); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; pages.inert = on;
    if (on) history.pushState({ over: true }, ''); else if (!moved && isOver()) history.back();
  }
  addEventListener('popstate', () => { if (menuOpen() && !isOver()) openMenu(false); });
  menu.addEventListener('click', () => openMenu(!menuOpen()));
  // a link picked in the menu takes the place of the menu's own step
  $$('.top a').forEach(a => a.addEventListener('click', e => {
    if (!menuOpen() || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (a.hash === (location.hash || '#reel')) return openMenu(false);
    location.replace(a.hash); openMenu(false, true);
  }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen()) { openMenu(false); menu.focus(); } });
  matchMedia('(max-width: 640px)').addEventListener('change', () => openMenu(false));

  /* ---------- pages ---------- */
  const views = Object.fromEntries(['reel', 'grid', 'before-after', 'photos', 'about', 'contact'].map(k => [k, $('#view-' + k)]));
  function resume() { if (view === 'reel' && cur >= 0 && !document.hidden && !player.open) play(layers[cur].video); }
  // the address of a film opens it: here = this step in the history is already the film's own
  function openLinked(f, here) { const same = ofStyle[f.style]; openFilm(same, same.indexOf(f), here); }
  function route() {
    const film = linked();
    if (film) { if (!player.open || list[at] !== film) openLinked(film, true); return; }
    const to = views[location.hash.slice(1)] ? location.hash.slice(1) : 'reel';
    if (to === view) return;
    const from = views[view]; view = to; document.body.dataset.view = to;
    $$('[data-nav]').forEach(a => { a.dataset.nav === to ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    reticle.classList.remove('live', 'open');
    layers.forEach(L => L.video && L.video.pause());
    const enter = () => {
      Object.entries(views).forEach(([k, n]) => { n.hidden = k !== view; });
      const n = views[view]; scrollTo(0, 0);
      if (from) { from.classList.remove('off'); n.classList.add('off'); n.offsetWidth; n.classList.remove('off'); }
      resume();
    };
    if (!from) return enter();
    from.classList.add('off'); setTimeout(enter, calm.matches ? 0 : 260);
  }
  addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', () => { document.hidden ? layers.forEach(L => L.video && L.video.pause()) : resume(); if (!calm.matches) onScreen.forEach(c => { document.hidden ? c.video.pause() : play(c.video); }); });
  addEventListener('resize', () => paint(true));

  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Qatar', hour: '2-digit', minute: '2-digit' });
  const setClock = () => { $('.clock').textContent = clock.format(new Date()) + ' AST'; };
  setClock(); setInterval(setClock, 5000);

  // someone arrives on a film's link: the grid goes underneath, so Back and Close lead there
  const first = linked(); if (first) history.replaceState(null, '', '#grid');
  route(); show(0, 0);
  layers[0].img.addEventListener('load', () => paint(true));
  resume(); tick();
  if (first) openLinked(first);
})();
