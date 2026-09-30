import { gsap, ScrollTrigger, $, $$ } from '../core.js';
import * as ART from '../art/art.js';

/**
 * The Crumble kitchen: six stations side by side (100vw each), the chef walks with the camera.
 * Timeline is 60 units: station i plays in [10i, 10i + 8], the camera pans in [10i + 8, 10i + 10].
 * Every cookie here is a real photo; only the kitchen is drawn.
 */
export function initKitchen(burst) {
  const root = $('.kitchen');
  const pin = $('.kitchen-pin', root);
  const world = $('.kitchen-world', root);

  $$('[data-art]', root).forEach((el) => { const fn = ART[el.dataset.art]; if (fn) el.insertAdjacentHTML('afterbegin', fn()); });
  // shelves: glass jars of real cookies
  const jarCookies = ['classic-chocolate-chip', 'double-chocolate', 'lotus-lava', 'peanut-butter', 'chocolate-chip-walnut', 'chocolate-hazelnut-filled'];
  $$('.k-shelf', root).forEach((s, k) => {
    s.innerHTML = [0, 1, 2].map((j) => `<div class="k-jar"><img src="/img/cut/${jarCookies[(k * 2 + j) % jarCookies.length]}.webp" alt="" loading="lazy" /></div>`).join('');
  });

  const chef = $('.chef', root);
  pin.appendChild(chef); // the chef travels with the camera
  const armL = $('.arm-l', chef), armR = $('.arm-r', chef), head = $('.chef-head', chef), body = $('.ill-chef', chef);
  gsap.set(armL, { transformOrigin: '75% 0%' });
  gsap.set(armR, { transformOrigin: '25% 0%' });
  gsap.set(head, { transformOrigin: '50% 100%' });

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  const vw = () => innerWidth;
  const rect = (el) => {
    let x = 0, y = 0, n = el;
    while (n && !n.classList.contains('station')) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  /** one-way keyframes are flaky with function values; drive "wiggles" through a proxy */
  const wave = (el, prop, vals, at, dur) => {
    const p = { v: 0 };
    tl.fromTo(p, { v: 0 }, { v: 1, duration: dur, immediateRender: false, onUpdate: () => {
      const f = p.v * (vals.length - 1), i = Math.min(vals.length - 2, Math.floor(f)), k = f - i;
      gsap.set(el, { [prop]: vals[i] + (vals[i + 1] - vals[i]) * k });
    } }, at);
  };

  /* -------- camera + chef walk -------- */
  for (let i = 0; i < 5; i++) {
    const at = 10 * i + 8;
    tl.fromTo(world, { x: () => -i * vw() }, { x: () => -(i + 1) * vw(), duration: 2, ease: 'power2.inOut', immediateRender: false }, at);
    wave(body, 'y', [0, -12, 0, -12, 0, -12, 0], at, 2);
    wave([armL, armR], 'rotate', [0, 14, -14, 14, -14, 0], at, 2);
  }

  /* -------- 01 gather -------- */
  const g = $('.st-gather', root), pour = $('.pour', g);
  const bowl = $('.p-bowl', g), flour = $('.p-flour', g), choc = $('.p-choc', g), butter = $('.p-butter', g), egg = $('.p-egg', g), sugar = $('.p-sugar', g);
  const target = () => { const b = rect(bowl); return { x: b.x + b.w * 0.5, y: b.y + b.h * 0.22 }; };
  let seed = 7; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const spawn = (n, make) => Array.from({ length: n }, (_, i) => { const el = document.createElement('i'); make(el, i); pour.appendChild(el); return el; });
  const flourDots = spawn(34, (el) => { const s = 5 + r() * 9; Object.assign(el.style, { width: `${s}px`, height: `${s}px`, background: '#fffaf0', boxShadow: '0 0 0 1px rgba(1,1,151,.08)' }); });
  const chunks = spawn(16, (el) => { el.innerHTML = ART.chunk(); Object.assign(el.style, { width: '15px', height: '15px', borderRadius: '0' }); });
  const sugarDots = spawn(22, (el) => { const s = 4 + r() * 4; Object.assign(el.style, { width: `${s}px`, height: `${s}px`, background: '#b77a45', borderRadius: '2px' }); });
  gsap.set([...flourDots, ...chunks, ...sugarDots], { autoAlpha: 0 });

  const flight = (el, from, to, t, dur, { lift = 80, spin = 360, own = false, hide = true } = {}) => {
    const p = { v: 0 };
    tl.set(el, { autoAlpha: 1 }, t)
      .fromTo(p, { v: 0 }, { v: 1, duration: dur, immediateRender: false, onUpdate: () => {
        const f = from(), e = to(), k = p.v;
        let x = f.x + (e.x - f.x) * k, y = f.y + (e.y - f.y) * k - Math.sin(Math.PI * k) * lift;
        if (own) { const o = rect(el); x -= o.x; y -= o.y; }
        gsap.set(el, { x, y, rotate: spin * k });
      } }, t);
    if (hide) tl.set(el, { autoAlpha: 0 }, t + dur);
  };
  const arc = (els, from, t0, span) => els.forEach((el, i) => {
    const jit = (r() - 0.5) * 60, jy = (r() - 0.5) * 12, sp = 360 * (r() > 0.5 ? 1 : -1);
    flight(el, from, () => { const tg = target(); return { x: tg.x + jit, y: tg.y + jy }; }, t0 + (i / els.length) * span, 1.1, { lift: 70, spin: sp });
  });
  const top = (el, dx = 0.5) => () => { const b = rect(el); return { x: b.x + b.w * dx, y: b.y + b.h * 0.1 }; };
  const at = (el) => () => { const o = rect(el); return { x: o.x, y: o.y }; };
  const into = (el, dy = 20) => () => { const tg = target(), o = rect(el); return { x: tg.x - o.w * 0.5, y: tg.y - dy }; };

  tl.fromTo(flour, { rotate: 0 }, { rotate: 58, transformOrigin: '90% 100%', duration: 0.8, ease: 'power2.out', immediateRender: false }, 0.6)
    .to(flour, { rotate: 0, duration: 0.6, ease: 'power2.in' }, 2.6);
  arc(flourDots, top(flour, 0.9), 1.0, 1.8);
  const puff = document.createElement('i');
  Object.assign(puff.style, { width: '150px', height: '80px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,250,240,.95), rgba(255,250,240,0))' });
  pour.appendChild(puff);
  tl.fromTo(puff, { x: () => target().x - 75, y: () => target().y - 40, scale: 0.2, autoAlpha: 0 }, { scale: 1.6, autoAlpha: 1, duration: 0.8, ease: 'power2.out', immediateRender: false }, 2.0)
    .to(puff, { autoAlpha: 0, y: '-=40', duration: 1 }, 2.8);
  flight(egg, at(egg), into(egg, 30), 2.2, 1.1, { lift: 170, spin: -300, own: true, hide: false });
  tl.to(egg, { autoAlpha: 0, scale: 1.4, duration: 0.2 }, 3.25);
  flight(butter, at(butter), into(butter), 2.9, 1.2, { lift: 140, spin: -90, own: true, hide: false });
  tl.to(butter, { autoAlpha: 0, scale: 0.6, duration: 0.25 }, 4.0)
    .fromTo(sugar, { rotate: 0 }, { rotate: 62, transformOrigin: '90% 100%', duration: 0.7, ease: 'power2.out', immediateRender: false }, 3.8)
    .to(sugar, { rotate: 0, duration: 0.5 }, 5.4);
  arc(sugarDots, top(sugar, 0.9), 4.2, 1.2);
  tl.fromTo(choc, { rotate: 0 }, { rotate: -50, transformOrigin: '10% 100%', duration: 0.7, ease: 'power2.out', immediateRender: false }, 5.2)
    .to(choc, { rotate: 0, duration: 0.5 }, 7.2);
  arc(chunks, top(choc, 0.1), 5.6, 1.6);
  tl.fromTo($('.bowl-fill', g), { opacity: 0, scaleY: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scaleY: 1, duration: 5, immediateRender: false }, 1.8);
  wave(bowl, 'rotate', [0, -3, 3, -2, 2, 0], 1.4, 6);
  wave(armL, 'rotate', [0, 30, 0, 30, 0], 1, 6);
  wave(head, 'rotate', [0, 8, 8, 0], 0.5, 7);

  /* -------- 02 mix -------- */
  const m = $('.st-mix', root), beater = $('.mixer-beater', m), mixHead = $('.mixer-head', m), dough = $('.mixer-dough', m);
  gsap.set(mixHead, { transformOrigin: '82% 42%' });
  gsap.set($('.oven-dial', root), { transformOrigin: '50% 50%' });
  gsap.set(beater, { transformOrigin: '50% 50%' });
  const spin = { a: 0 };
  tl.fromTo(mixHead, { rotate: -22 }, { rotate: 0, duration: 1, ease: 'back.out(2)', immediateRender: false }, 10.3)
    .fromTo(spin, { a: 0 }, { a: Math.PI * 60, duration: 5.6, ease: 'power1.inOut', immediateRender: false, onUpdate: () => gsap.set(beater, { scaleX: Math.cos(spin.a) }) }, 11.2)
    .fromTo(dough, { attr: { ry: 9, rx: 54 }, fill: '#f6e8cc' }, { attr: { ry: 16, rx: 58 }, fill: '#d9a86a', duration: 5.6, immediateRender: false }, 11.2)
    .fromTo($('.p-mixer', m), { x: 0 }, { x: 0, duration: 5.6, immediateRender: false, onUpdate() { gsap.set($('.p-mixer', m), { x: Math.sin(this.progress() * 180) * 1.5 }); } }, 11.2)
    .to(mixHead, { rotate: -22, duration: 0.8, ease: 'power2.inOut' }, 17);
  wave(armR, 'rotate', [0, -35, -35, 0], 10.5, 6.5);

  /* -------- 03 scoop: real dough balls -------- */
  const sc = $('.st-scoop', root), balls = $('.balls', sc);
  const ballEls = Array.from({ length: 5 }, (_, i) => {
    const el = document.createElement('img');
    el.src = '/img/cut/classic-chocolate-chip.webp'; el.alt = '';
    el.style.left = `${3 + i * 19.5}%`;
    balls.appendChild(el);
    return el;
  });
  ballEls.forEach((el, i) => {
    const t = 20.6 + i * 1.3;
    tl.fromTo(el, { y: -160, scale: 0.2, rotate: -40, autoAlpha: 0 }, { y: 0, scale: 0.78, rotate: i * 30, autoAlpha: 1, duration: 0.8, ease: 'back.out(2.2)', immediateRender: false }, t);
    wave(armR, 'rotate', [0, -48, 0], t - 0.3, 0.8);
  });

  /* -------- 04 bake: raw to golden, behind real oven glass -------- */
  const bk = $('.st-bake', root), win = $('.oven-cookies', bk), glow = $('.oven-glow', bk), dial = $('.oven-dial', bk), timer = $('[data-timer]', bk), heat = $('.heat', bk);
  const baked = ['classic-chocolate-chip', 'chocolate-chip-walnut', 'double-chocolate'].map((h) => {
    const ck = document.createElement('div'); ck.className = 'ck';
    ck.innerHTML = `<img class="raw" src="/img/cut/classic-chocolate-chip.webp" alt="" /><img class="done" src="/img/cut/${h}.webp" alt="" />`;
    win.appendChild(ck);
    return { ck, done: $('.done', ck), raw: $('.raw', ck) };
  });
  for (let i = 0; i < 7; i++) { const w = document.createElement('i'); w.style.left = `${10 + i * 13}%`; heat.appendChild(w); }
  const clock = { t: 0 };
  tl.fromTo(dial, { rotate: 0 }, { rotate: 230, duration: 0.8, ease: 'back.out(2)', immediateRender: false }, 30.4)
    .fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 1.2, immediateRender: false }, 30.8)
    .fromTo(baked.map((b) => b.done), { opacity: 0 }, { opacity: 1, duration: 5, stagger: 0.2, immediateRender: false }, 31.2)
    .fromTo(baked.map((b) => b.raw), { opacity: 1 }, { opacity: 0, duration: 5, stagger: 0.2, immediateRender: false }, 31.4)
    .fromTo(baked.map((b) => b.ck), { scale: 0.74 }, { scale: 1, duration: 5, ease: 'power1.out', immediateRender: false }, 31.2)
    .fromTo(clock, { t: 0 }, { t: 720, duration: 5.4, immediateRender: false, onUpdate: () => {
      const s = Math.round(clock.t); timer.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    } }, 31)
    .fromTo($$('i', heat), { opacity: 0, scaleY: 0.4 }, { opacity: 0.9, scaleY: 1, duration: 1, stagger: 0.1, immediateRender: false }, 31.4)
    .to($$('i', heat), { opacity: 0, duration: 0.6 }, 37)
    .to(glow, { opacity: 0.25, duration: 0.8 }, 37)
    .fromTo($('.oven-steam', bk), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, immediateRender: false }, 36.8);
  wave(timer.parentNode, 'scale', [1, 1.2, 1], 36.6, 0.6);
  wave(head, 'rotate', [0, -10, -10, 0], 30.5, 6);

  /* -------- 05 taste test: the chef breaks one open -------- */
  const ts = $('.st-taste', root), thL = $('.th-l', ts), thR = $('.th-r', ts), molten = $('.taste-molten', ts), stamp = $('.taste-stamp', ts);
  tl.fromTo([thL, thR], { y: -40, rotate: -20, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 0.8, ease: 'back.out(1.8)', immediateRender: false }, 40.3)
    .fromTo(thL, { x: 0 }, { x: () => -innerWidth * 0.012, rotate: -3, duration: 0.2, ease: 'power3.out', immediateRender: false }, 42)
    .fromTo(thR, { x: 0 }, { x: () => innerWidth * 0.012, rotate: 3, duration: 0.2, ease: 'power3.out', immediateRender: false }, 42)
    .to(thL, { x: () => -innerWidth * 0.12, y: 30, rotate: -24, duration: 1.4, ease: 'power2.out' }, 42.6)
    .to(thR, { x: () => innerWidth * 0.12, y: 30, rotate: 22, duration: 1.4, ease: 'power2.out' }, 42.6)
    .fromTo(molten, { autoAlpha: 0, y: 60, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: 'back.out(1.6)', immediateRender: false }, 43)
    .fromTo(stamp, { autoAlpha: 0, scale: 2.2, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: -12, duration: 0.5, ease: 'back.out(2.5)', immediateRender: false }, 45.2);
  wave(armL, 'rotate', [0, 40, 70, 20, 0], 41.4, 2.6);
  wave(armR, 'rotate', [0, -40, -70, -20, 0], 41.4, 2.6);
  wave(head, 'rotate', [0, -6, 6, -4, 0], 43, 2.4);
  let prevT = 0;

  /* -------- 06 box -------- */
  const bx = $('.st-box', root), slots = $('.box-cookies', bx), lid = $('.box-lid', bx), boxEl = $('.p-box', bx);
  ['classic-chocolate-chip', 'lotus-lava', 'double-chocolate', 'chocolate-hazelnut-filled'].forEach((h, i) => {
    const el = document.createElement('img'); el.src = `/img/cut/${h}.webp`; el.alt = '';
    slots.appendChild(el);
    tl.fromTo(el, { y: -320, rotate: -60, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 1, ease: 'bounce.out', immediateRender: false }, 50.6 + i);
  });
  tl.fromTo(lid, { rotateX: -110, autoAlpha: 0 }, { rotateX: 0, autoAlpha: 1, duration: 1.4, ease: 'power2.inOut', immediateRender: false }, 55);
  wave(boxEl, 'scale', [1, 1.06, 0.98, 1], 56.4, 0.8);
  tl.fromTo(armL, { rotate: 0 }, { rotate: 80, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, 57)
    .fromTo(armR, { rotate: 0 }, { rotate: -80, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, 57)
    .set({}, {}, 60);

  /* -------- copy + HUD -------- */
  const steps = $$('.k-steps li', root), bar = $('.k-progress i', root);
  const copies = $$('.st-copy', root);
  gsap.set(copies, { autoAlpha: 0, y: 40 });
  copies.forEach((c, i) => {
    tl.fromTo(c, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', immediateRender: false }, 10 * i + (i ? 0.2 : 0))
      .to(c, { autoAlpha: 0, y: -30, duration: 0.6, ease: 'power2.in' }, 10 * i + 8.2);
  });
  tl.eventCallback('onUpdate', () => {
    const t = tl.time(), idx = Math.min(5, Math.floor((t + 1) / 10));
    steps.forEach((s, i) => s.classList.toggle('is-on', i === idx));
    bar.style.transform = `scaleX(${(t / 60).toFixed(4)})`;
    if (prevT < 42 && t >= 42) burst(thL.parentNode.getBoundingClientRect(), 60);
    prevT = t;
  });

  ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.8, animation: tl, invalidateOnRefresh: true });

  // idle life: breathing, blinking, steam
  gsap.to($('.chef-body', chef), { scaleY: 1.012, transformOrigin: '50% 100%', duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to($('.chef-eyes', chef), { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.1, repeat: -1, yoyo: true, repeatDelay: 2.8 });
  $$('.ill-steam path', root).forEach((p, i) => gsap.fromTo(p, { y: 10, opacity: 0 }, { y: -30, opacity: 0.9, duration: 1.8, repeat: -1, delay: i * 0.5, ease: 'sine.inOut', yoyo: true }));
}
