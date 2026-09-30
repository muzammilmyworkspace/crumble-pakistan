import { gsap, ScrollTrigger, $, $$, scroll, lenis, finePointer, isMobile, reduced } from './core.js';

/* ---------------- loader: follows real init progress, then hands its cookie to the hero ---------------- */
export function createLoader() {
  const root = $('.loader');
  const cookie = $('.loader-cookie', root);
  const count = $('[data-count]', root);
  const line = $('.loader-line', root);
  const bar = $('.loader-bar i', root);
  const lines = ['Preheating the oven', 'Creaming the butter', 'Folding in the chocolate', 'Boxing it warm'];
  const shown = { v: 0 };
  const spin = gsap.to(cookie, { rotate: 360, duration: 14, repeat: -1, ease: 'none' });
  gsap.from(cookie, { scale: 0.3, autoAlpha: 0, duration: 1.1, ease: 'back.out(1.5)' });
  const render = () => {
    count.textContent = Math.round(shown.v);
    bar.style.transform = `scaleX(${shown.v / 100})`;
    line.textContent = lines[Math.min(3, Math.floor(shown.v / 26))];
  };
  return {
    progress(p) { gsap.to(shown, { v: Math.min(p, 92), duration: 0.4, ease: 'power1.out', onUpdate: render, overwrite: true }); },
    finish(target) {
      return new Promise((resolve) => {
        const tl = gsap.timeline({ onComplete: () => { spin.kill(); root.remove(); } });
        tl.to(shown, { v: 100, duration: 0.9, ease: 'power1.inOut', onUpdate: render })
          .to([$('.loader-meta', root), $('.loader-logo', root), $('.loader-bar', root)], { autoAlpha: 0, y: -16, duration: 0.45, ease: 'power2.in' });
        if (target) {
          // FLIP the spinning cookie onto the hero cookie
          tl.add(() => {
            const a = cookie.getBoundingClientRect(), b = target.getBoundingClientRect();
            spin.pause();
            gsap.to(cookie, {
              x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2),
              scale: b.width / a.width, rotate: '+=' + (360 - (gsap.getProperty(cookie, 'rotate') % 360)),
              duration: 1.05, ease: 'power3.inOut',
            });
          }, '-=0.1');
          tl.to(root, { backgroundColor: 'rgba(1,1,151,0)', duration: 0.7, ease: 'power2.inOut' }, '+=0.35');
          tl.add(resolve, '-=0.55');
          tl.set(cookie, { autoAlpha: 0 }, '+=0.05');
        } else {
          tl.add(resolve).to(root, { autoAlpha: 0, duration: 0.6 });
        }
      });
    },
  };
}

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

/* ---------------- crumbs: real cookie texture torn into shards ---------------- */
let crumbImg = null;
export function initCrumbs(src) {
  const c = $('.crumb-burst');
  const ctx = c.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  crumbImg = new Image(); crumbImg.src = src;
  const P = [];
  let W, H;
  const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  let running = false;
  const tick = (t, dt) => {
    ctx.clearRect(0, 0, W, H);
    const k = Math.min(dt, 40) / 16.6;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.vy += 0.42 * k; p.vx *= 0.992; p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k;
      if (p.y > H + 40) { P.splice(i, 1); continue; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.beginPath(); p.poly.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
      ctx.shadowColor = 'rgba(0,0,30,.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      ctx.fillStyle = '#b77a3f'; ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.clip();
      ctx.drawImage(crumbImg, p.sx, p.sy, p.sw, p.sw, -p.s, -p.s, p.s * 2, p.s * 2);
      ctx.restore();
    }
    if (!P.length) { gsap.ticker.remove(tick); running = false; ctx.clearRect(0, 0, W, H); }
  };
  return function burst(rect, n = 70) {
    if (reduced() || !crumbImg.complete) return;
    const iw = crumbImg.naturalWidth;
    for (let i = 0; i < n; i++) {
      const s = 3 + Math.random() ** 2.2 * 16;
      const sides = 5 + ((Math.random() * 4) | 0);
      const poly = Array.from({ length: sides }, (_, j) => {
        const a = (j / sides) * Math.PI * 2 + Math.random() * 0.5, rr = s * (0.55 + Math.random() * 0.5);
        return [Math.cos(a) * rr, Math.sin(a) * rr];
      });
      const sw = iw * (0.02 + s / 400);
      P.push({
        x: rect.left + rect.width * (0.46 + Math.random() * 0.08), y: rect.top + rect.height * (0.15 + Math.random() * 0.7),
        vx: (Math.random() - 0.5) * 16, vy: -3 - Math.random() * 9, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
        s, poly, sw, sx: iw * (0.25 + Math.random() * 0.5) - sw / 2, sy: iw * (0.25 + Math.random() * 0.5) - sw / 2,
      });
    }
    if (!running) { running = true; gsap.ticker.add(tick); }
  };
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
