// Motion for the corporate page. Each scene is a function of time, so it can be replayed or checked at any moment.
const clamp = (x) => Math.min(1, Math.max(0, x));
const part = (t, a, b) => clamp((t - a) / (b - a));
const out = (x) => 1 - (1 - x) ** 4;
const inOut = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);

/** Runs a scene while its box is on screen and starts it again on the next visit. */
function play(box, scene, length = Infinity) {
  box.cpSeek = scene;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const clock = { start: 0, on: false };
  const tick = (now) => {
    if (!clock.on) return;
    const t = (now - clock.start) / 1000;
    scene(Math.min(t, length));
    if (t < length) requestAnimationFrame(tick);
  };
  scene(0);
  new IntersectionObserver(([e]) => {
    if (e.intersectionRatio > 0.6 && !clock.on) { clock.on = true; clock.start = performance.now(); requestAnimationFrame(tick); }
    else if (!e.isIntersecting) { clock.on = false; scene(0); }
  }, { threshold: [0, 0.65] }).observe(box);
  return clock;
}

// 3. Eight apps to feel calm? One is enough.
const phoneBox = document.getElementById('cp-one');
if (phoneBox) {
  const $ = (s) => phoneBox.querySelector(s);
  const [before, after, phone, home, grid, list, land, landName] = ['.cp-swap__a', '.cp-swap__b', '.cp-phone-3', '.cp-home', '.cp-grid', '.cp-alerts', '.cp-land__icon', '.cp-land__name'].map($);
  const badges = [...phoneBox.querySelectorAll('.cp-badge')];
  const alerts = [...phoneBox.querySelectorAll('.cp-alert')];
  const arrive = [0.9, 1.5, 2.0, 2.42, 2.78, 3.08, 3.34, 3.58, 3.8];
  const quiet = 4.7;
  play(phoneBox, (t) => {
    badges.forEach((b, i) => {
      const n = Math.floor(clamp((t - 0.35 - (i % 7) * 0.13) / 3.6) * (4 + ((i * 7) % 23)));
      b.textContent = n || '';
      b.style.opacity = n ? 1 : 0;
    });
    // Each alert slides in at the top and moves the others down; the phone gives one short, small buzz.
    let buzz = 0;
    arrive.forEach((a) => { const d = t - a; if (d > 0 && d < 0.3) buzz += Math.sin(d * 150) * 1.3 * (1 - d / 0.3); });
    phone.style.transform = `translateX(${buzz.toFixed(2)}px)`;
    alerts.forEach((card, i) => {
      const come = out(part(t, arrive[i], arrive[i] + 0.5));
      let row = 0;
      for (let k = i + 1; k < alerts.length; k++) row += out(part(t, arrive[k], arrive[k] + 0.5));
      const order = alerts.length - 1 - i;
      const go = inOut(part(t, quiet + order * 0.045, quiet + 0.5 + order * 0.045));
      card.style.opacity = come * (1 - go);
      card.style.transform = `translateY(${(row * 74 - (1 - come) * 34 - go * 22).toFixed(1)}px) scale(${(0.95 + 0.05 * come - 0.04 * go).toFixed(3)})`;
      card.style.zIndex = i;
    });
    list.style.opacity = 1;
    const calm = inOut(part(t, quiet + 0.25, quiet + 1.35));
    grid.style.opacity = 1 - calm;
    home.style.transform = `scale(${1.1 - 0.1 * out(part(t, quiet + 0.2, quiet + 3))})`;
    home.style.filter = calm < 1 ? `saturate(${0.35 + 0.65 * calm}) blur(${((1 - calm) * 5).toFixed(1)}px)` : 'none';
    const icon = out(part(t, quiet + 0.95, quiet + 1.85));
    land.style.opacity = icon;
    land.style.transform = `translateY(${(1 - icon) * -26}px) scale(${1.22 - 0.22 * icon})`;
    const name = out(part(t, quiet + 1.35, quiet + 2.1));
    landName.style.opacity = name;
    landName.style.transform = `translateY(${(1 - name) * 12}px)`;
    before.style.opacity = 1 - part(t, quiet + 0.45, quiet + 0.75);
    const swap = out(part(t, quiet + 0.72, quiet + 1.3));
    after.style.opacity = swap;
    after.style.transform = `translateY(${(1 - swap) * 12}px)`;
  }, 8);
}

// 6. Good for them, good for you: the box turns to the left, again and again.
const turnBox = document.getElementById('cp-both');
if (turnBox) {
  const cube = turnBox.querySelector('.cp-cube');
  const faces = [...turnBox.querySelectorAll('.cp-face')];
  const tabs = [...turnBox.querySelectorAll('.cp-tabs button')];
  const stay = 3.6, turn = 1.25, step = stay + turn;
  const scene = (t) => {
    const n = Math.floor(t / step), local = t - n * step;
    const move = inOut(part(local, stay, step));
    const half = turnBox.clientWidth / 2;
    cube.style.transform = `translateZ(${(-half - 380 * Math.sin(Math.PI * move)).toFixed(1)}px) rotateY(${(-90 * (n + move)).toFixed(3)}deg)`;
    faces.forEach((face, i) => {
      const now = i === n % 2;
      const shown = now || move > 0;
      face.style.visibility = shown ? 'visible' : 'hidden';
      if (!shown) return;
      face.style.transform = `rotateY(${90 * (now ? n : n + 1)}deg) translateZ(${half}px)`;
      const since = now ? (n === 0 ? local : local + turn * 0.45) : local - stay - turn * 0.55;
      face.querySelectorAll('.cp-label, h2, li').forEach((el, k) => {
        const p = out(part(since, k * 0.11, k * 0.11 + 0.7));
        el.style.opacity = p;
        el.style.transform = `translateX(${(1 - p) * 34}px)`;
      });
      const drift = now ? local + (n ? turn : 0) : local - stay;
      face.querySelector('.cp-face__photo').style.transform = `scale(${(1.08 - 0.012 * Math.min(drift, 6)).toFixed(4)})`;
    });
    const active = (n + (move > 0.5 ? 1 : 0)) % 2;
    tabs.forEach((b, i) => {
      if (i === active) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      b.style.setProperty('--done', i === n % 2 ? (move > 0.5 ? 0 : part(local, 0, stay).toFixed(3)) : 0);
    });
  };
  const clock = play(turnBox, scene);
  if (!clock) scene(1.5);
  tabs.forEach((b, i) => b.addEventListener('click', () => {
    if (!clock) { scene(i * step + 1.5); return; }
    const t = (performance.now() - clock.start) / 1000, n = Math.floor(t / step);
    if (n % 2 !== i && t - n * step < stay) clock.start -= (stay - (t - n * step)) * 1000;
  }));
}
