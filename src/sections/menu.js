import { gsap, ScrollTrigger, $, $$, isMobile } from '../core.js';
import { FLAVOURS, BOXES, CARDS, product } from '../data/content.js';

/* horizontal flavour reel: the room takes on each cookie's colour as it slides past */
export function initFlavours() {
  const sec = $('.flavours'), pin = $('.fl-pin', sec), track = $('.fl-track', sec), bar = $('.fl-progress i', sec);
  track.innerHTML = FLAVOURS.map((f, i) => `
    <article class="fl-card">
      <span class="fl-idx">${String(i + 1).padStart(2, '0')}</span>
      <a class="fl-img" href="${product(f.h)}" target="_blank" rel="noopener" data-cursor="order"><img src="/img/cut/${f.h}-stack.webp" alt="${f.name} cookies stacked, broken open" loading="lazy" /></a>
      <div class="fl-meta">
        ${f.tag ? `<span class="tag">${f.tag}</span>` : ''}
        <h3>${f.name}</h3>
        <p>${f.note}</p>
        <div class="row"><span>Rs 1,950 · box of 4</span><a href="${product(f.h)}" target="_blank" rel="noopener" data-cursor="order">Order</a></div>
      </div>
    </article>`).join('');
  const cards = $$('.fl-card', track);
  const imgs = cards.map((c) => $('img', c));

  const dist = () => track.scrollWidth - innerWidth;
  const size = () => { sec.style.height = `${dist() + innerHeight}px`; };
  size();
  let cur = -1;
  const setTheme = (i) => {
    if (i === cur) return; cur = i;
    pin.style.setProperty('--fl-bg', FLAVOURS[i].bg);
    pin.style.setProperty('--fl-ink', FLAVOURS[i].ink);
  };
  setTheme(0);
  const tw = gsap.to(track, { x: () => -dist(), ease: 'none' });
  let lastX = 0;
  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.7, animation: tw, invalidateOnRefresh: true,
    onRefreshInit: size,
    onUpdate: (st) => { bar.style.transform = `scaleX(${st.progress})`; },
  });
  // per-frame: theme follows the card nearest the centre, cookies lean into the motion
  const lean = imgs.map((im) => gsap.quickTo(im, 'rotate', { duration: 0.6, ease: 'power3' }));
  gsap.ticker.add(() => {
    const x = gsap.getProperty(track, 'x');
    const v = x - lastX; lastX = x;
    if (Math.abs(v) < 0.01 && cur > -1) return;
    const mid = innerWidth * (isMobile() ? 0.5 : 0.62);
    let best = 0, bd = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bd) { bd = d; best = i; }
    });
    setTheme(best);
    const r = gsap.utils.clamp(-10, 10, v * 0.35);
    lean.forEach((q) => q(r));
  });
  gsap.from('.fl-head > *', { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 60%' } });
}

export function initBoxes() {
  $('.box-grid').innerHTML = BOXES.map((b) => `
    <a class="box-card" href="${product(b.h)}" target="_blank" rel="noopener" data-cursor="order">
      ${b.tag ? `<span class="tag">${b.tag}</span>` : ''}
      <div class="bx-img"><img src="/img/cut/${b.h}-stack.webp" alt="${b.name}" loading="lazy" /></div>
      <h3>${b.name}</h3><p>${b.note}</p>
      <div class="row"><span>Rs 1,950 · 4 · Rs 3,750 · 8</span><span class="go">Order</span></div>
    </a>`).join('');
  $$('.box-card .go').forEach((g) => { g.style.cssText = 'padding:.6rem 1.2rem;border-radius:99px;background:var(--navy);color:#fff;font-size:.85rem'; });
  $('.sweet-cards').innerHTML = CARDS.map((c) => `<a href="${product(c.h)}" target="_blank" rel="noopener">${c.name}</a>`).join('');
  gsap.from('.box-card', { y: 80, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.box-grid', start: 'top 85%' } });
  gsap.from('.sweet-cards a', { y: 20, autoAlpha: 0, rotate: -6, duration: 0.7, stagger: 0.06, ease: 'back.out(2)', scrollTrigger: { trigger: '.sweet', start: 'top 85%' } });
}
