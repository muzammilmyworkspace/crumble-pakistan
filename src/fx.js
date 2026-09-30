import { gsap, ScrollTrigger, $, $$, scroll, lenis, finePointer, isMobile, reduced } from './core.js';

/* ---------------- header ---------------- */
export function initHeader() {
  const hdr = $('.hdr'), notice = $('.notice');
  let last = 0;
  gsap.ticker.add(() => {
    const y = scroll.y;
    hdr.classList.toggle('is-solid', y > 80);
    if (Math.abs(y - last) > 8) {
      const hide = y > last && y > 500 && !document.body.classList.contains('nav-open');
      hdr.classList.toggle('is-hidden', hide); notice.classList.toggle('is-hidden', hide);
      last = y;
    }
  });
  const burger = $('.hdr-burger');
  const toggle = (on) => { document.body.classList.toggle('nav-open', on); on ? lenis?.stop() : lenis?.start(); };
  burger.addEventListener('click', () => toggle(!document.body.classList.contains('nav-open')));
  $$('.mnav a').forEach((a) => a.addEventListener('click', () => toggle(false)));
}

/* ---------------- cursor ---------------- */
export function initCursor() {
  if (!finePointer() || isMobile()) return;
  const el = $('.cursor');
  document.documentElement.classList.add('has-cursor');
  const setX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
  const setY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('mousemove', (e) => { setX(e.clientX); setY(e.clientY); }, { passive: true });
  document.addEventListener('mouseover', (e) => {
    const order = e.target.closest('[data-cursor="order"]');
    el.classList.toggle('is-order', !!order);
    el.classList.toggle('is-link', !order && !!e.target.closest('a, button, input'));
  });
}

/* ---------------- loader: somebody keeps biting the cookie while the site loads ---------------- */
export function createLoader(burst) {
  const root = $('.loader');
  const holder = $('.loader-cookie', root);
  const cv = $('.loader-canvas', root), ctx = cv.getContext('2d');
  const count = $('[data-count]', root);
  const line = $('.loader-line', root);
  const bar = $('.loader-bar i', root);
  const lines = ['Preheating the oven', 'Just one bite…', 'Okay, maybe two', 'Who ate the cookie?!', 'Baking a fresh one'];
  const img = new Image(); img.src = '/img/cut/classic-chocolate-chip.webp';
  const S = cv.width;
  const bites = [];
  const draw = () => {
    ctx.clearRect(0, 0, S, S);
    if (!img.complete) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(img, 0, 0, S, S);
    ctx.globalCompositeOperation = 'destination-out';
    bites.forEach(({ a, r }) => {
      const cx = S / 2 + Math.cos(a) * S * 0.5, cy = S / 2 + Math.sin(a) * S * 0.5;
      // a bite = a row of overlapping tooth marks
      for (let k = -2; k <= 2; k++) {
        const aa = a + Math.PI / 2, off = k * r * 0.42;
        ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * off, cy + Math.sin(aa) * off, r * (1 - Math.abs(k) * 0.12), 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.globalCompositeOperation = 'source-over';
  };
  img.onload = draw; draw();
  const plan = [{ at: 22, a: -0.6, r: S * 0.14 }, { at: 44, a: 0.9, r: S * 0.16 }, { at: 66, a: 2.6, r: S * 0.18 }, { at: 86, a: 4.0, r: S * 0.2 }];
  let taken = 0;
  const shown = { v: 0 };
  gsap.from(holder, { scale: 0.3, rotate: -120, autoAlpha: 0, duration: 1.1, ease: 'back.out(1.5)' });
  const spin = gsap.to(holder, { rotate: '+=360', duration: 16, repeat: -1, ease: 'none' });
  const render = () => {
    count.textContent = Math.round(shown.v);
    bar.style.transform = `scaleX(${shown.v / 100})`;
    while (taken < plan.length && shown.v >= plan[taken].at) {
      const b = plan[taken++]; bites.push(b); draw();
      gsap.fromTo(holder, { scale: 0.92 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
      const rc = holder.getBoundingClientRect(), rot = (gsap.getProperty(holder, 'rotate') * Math.PI) / 180;
      const x = rc.left + rc.width / 2 + Math.cos(b.a + rot) * rc.width * 0.46, y = rc.top + rc.height / 2 + Math.sin(b.a + rot) * rc.height * 0.46;
      burst?.({ left: x - 30, top: y - 30, width: 60, height: 60 }, 16, 0.6);
      line.textContent = lines[taken];
    }
    if (!taken) line.textContent = lines[0];
  };
  render();
  return {
    progress(p) { gsap.to(shown, { v: Math.min(p, 90), duration: 0.45, ease: 'power1.out', onUpdate: render, overwrite: true }); },
    finish() {
      return new Promise((resolve) => {
        gsap.timeline({ onComplete: () => { spin.kill(); root.remove(); } })
          .to(shown, { v: 100, duration: 1.1, ease: 'power1.inOut', onUpdate: render })
          .to(holder, { scale: 0, rotate: '+=200', duration: 0.5, ease: 'back.in(2)' }, '+=0.2')
          .add(() => { const rc = holder.getBoundingClientRect(); burst?.({ left: rc.left - 60, top: rc.top - 60, width: 120, height: 120 }, 40, 1); }, '-=0.12')
          .to([$('.loader-meta', root), $('.loader-logo', root), $('.loader-bar', root)], { autoAlpha: 0, y: -16, duration: 0.35, ease: 'power2.in' }, '<')
          .add(resolve, '+=0.05')
          .to(root, { clipPath: 'inset(0% 0% 100% 0% round 0 0 50% 50%)', duration: 1, ease: 'power4.inOut' }, '<');
      });
    },
  };
}

/* ---------------- crumbs: real cookie texture torn into shards ----------------
   one canvas for everything: ambient crumbs drifting over the page (they react to
   scroll speed and the pointer), bursts when a cookie breaks, and a pinch on click. */
export function initCrumbs(src) {
  const c = $('.crumb-burst');
  const ctx = c.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const img = new Image(); img.src = src;
  const P = [];   // burst particles (gravity)
  const A = [];   // ambient particles (float)
  let W, H;
  const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const shard = (s) => {
    const sides = 5 + ((Math.random() * 4) | 0);
    return Array.from({ length: sides }, (_, j) => {
      const a = (j / sides) * Math.PI * 2 + Math.random() * 0.5, rr = s * (0.55 + Math.random() * 0.5);
      return [Math.cos(a) * rr, Math.sin(a) * rr];
    });
  };
  const tex = (s) => { const iw = img.naturalWidth || 900, sw = iw * (0.02 + s / 400); return { sw, sx: iw * (0.25 + Math.random() * 0.5) - sw / 2, sy: iw * (0.25 + Math.random() * 0.5) - sw / 2 }; };
  const paint = (p, alpha = 1) => {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = alpha;
    ctx.beginPath(); p.poly.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    ctx.fillStyle = p.col; ctx.fill();
    if (p.s > 3.5 && img.complete) { ctx.clip(); ctx.drawImage(img, p.sx, p.sy, p.sw, p.sw, -p.s, -p.s, p.s * 2, p.s * 2); }
    ctx.restore();
  };
  const cols = ['#b77a3f', '#c98c4f', '#8a5528', '#3b2314', '#d9a466'];

  // ambient crumbs
  if (!reduced()) {
    const n = isMobile() ? 16 : 30;
    for (let i = 0; i < n; i++) {
      const depth = 0.3 + Math.random() * 0.7, s = 1.6 + depth * 5.5;
      A.push({ x: Math.random() * W, y: Math.random() * H, s, depth, poly: shard(s), r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.02,
        sway: Math.random() * 6, col: cols[(Math.random() * cols.length) | 0], ...tex(s) });
    }
  }
  const mouse = { x: -999, y: -999 };
  addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  gsap.ticker.add((t, dt) => {
    if (document.hidden) return;
    ctx.clearRect(0, 0, W, H);
    const k = Math.min(dt, 40) / 16.6;
    const sv = gsap.utils.clamp(-60, 60, scroll.v || 0);
    for (const p of A) {
      p.y += (0.18 * p.depth - sv * 0.35 * p.depth) * k;
      p.x += Math.sin(t * 0.6 + p.sway) * 0.25 * p.depth * k;
      p.r += (p.vr + sv * 0.002) * k;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 9000) { const d = Math.sqrt(d2) || 1; p.x += (dx / d) * 2.2 * k; p.y += (dy / d) * 2.2 * k; }
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      if (p.y < -30) { p.y = H + 20; p.x = Math.random() * W; }
      if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
      paint(p, 0.45 + p.depth * 0.5);
    }
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.vy += 0.42 * p.g * k; p.vx *= 0.992; p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k;
      if (p.y > H + 40) { P.splice(i, 1); continue; }
      paint(p);
    }
  });

  const burst = (rect, n = 70, power = 1) => {
    if (reduced()) return;
    for (let i = 0; i < n; i++) {
      const s = 3 + Math.random() ** 2.2 * 16 * Math.max(0.5, power);
      P.push({
        x: rect.left + rect.width * (0.3 + Math.random() * 0.4), y: rect.top + rect.height * (0.2 + Math.random() * 0.6),
        vx: (Math.random() - 0.5) * 16 * power, vy: (-3 - Math.random() * 9) * power, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, g: 1,
        s, poly: shard(s), col: cols[(Math.random() * 3) | 0], ...tex(s),
      });
    }
    if (P.length > 400) P.splice(0, P.length - 400);
  };
  // a little pinch of crumbs wherever you click
  addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, input, label')) return;
    burst({ left: e.clientX - 10, top: e.clientY - 10, width: 20, height: 20 }, 12, 0.55);
  });
  return burst;
}

/* ---------------- generic reveals ---------------- */
export function initReveals() {
  $$('.reveal, .sec-head, .gf-copy, .ev-copy, .cr-grid > div:last-child, .vs-grid > div:first-child').forEach((el) => {
    gsap.from(el.children, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 82%' } });
  });
  $$('.reveal-img').forEach((el) => {
    const img = $('img', el);
    gsap.fromTo(el, { clipPath: 'inset(12% 8% 12% 8% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
    gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

/* ---------------- delivery steps ---------------- */
export function initSteps() {
  const steps = $('.steps'), items = $$('li', steps), fill = $('.steps-line i', steps);
  const vertical = () => isMobile();
  ScrollTrigger.create({
    trigger: steps, start: 'top 75%', end: 'bottom 55%', scrub: 0.6,
    onUpdate: (st) => {
      const p = st.progress;
      fill.style.transform = vertical() ? `scaleY(${p})` : `scaleX(${p})`;
      items.forEach((li, i) => li.classList.toggle('is-on', p >= i / items.length + 0.02 || p > 0.98));
    },
  });
  gsap.fromTo('.dl-bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.delivery', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------------- marquee + testimonials ---------------- */
export function initClients() {
  const ids = [1, 3, 4, 5, 6, 8, 9, 10, 14, 16, 17, 18, 19];
  const html = ids.map((i) => `<span><img src="/img/clients/client_${i}.webp" alt="Crumble corporate client" loading="lazy" /></span>`).join('');
  $('.marquee-track').innerHTML = html + html;
}

export function initTestimonials(list) {
  const slides = $('.testi-slides'), dots = $('.testi-dots');
  slides.innerHTML = list.map((t) => `<div class="t-slide"><p>${t.q}</p><b>${t.n}</b><small>${t.r}</small></div>`).join('');
  dots.innerHTML = list.map((_, i) => `<button aria-label="Testimonial ${i + 1}"><i></i></button>`).join('');
  const S = $$('.t-slide', slides), D = $$('button', dots);
  let cur = -1, timer;
  const show = (i) => {
    if (i === cur) return;
    if (cur > -1) {
      gsap.to(S[cur], { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power2.in' });
      gsap.set($('i', D[cur]), { scaleX: 0 });
    }
    cur = i;
    S[i].classList.add('is-on');
    gsap.fromTo(S[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.35, ease: 'power3.out' });
    timer?.kill();
    timer = gsap.fromTo($('i', D[i]), { scaleX: 0 }, { scaleX: 1, duration: 6.5, ease: 'none', onComplete: () => show((cur + 1) % S.length) });
  };
  D.forEach((d, i) => d.addEventListener('click', () => show(i)));
  gsap.set(S, { autoAlpha: 0 });
  ScrollTrigger.create({ trigger: '.testi', start: 'top 80%', once: true, onEnter: () => show(0) });
}

/* ---------------- Hannan parallax columns + footer ---------------- */
export function initHannan() {
  $$('.hn-col').forEach((col) => {
    const sp = +col.dataset.speed;
    gsap.fromTo(col, { yPercent: -sp * 100 }, { yPercent: sp * 100, ease: 'none', scrollTrigger: { trigger: '.hn-cols', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

export function initFooter() {
  gsap.fromTo('.foot-logo img', { yPercent: 70, autoAlpha: 0.2 }, { yPercent: 0, autoAlpha: 1, ease: 'power2.out', scrollTrigger: { trigger: '.foot', start: 'top 85%', end: 'bottom bottom', scrub: 0.6 } });
}
