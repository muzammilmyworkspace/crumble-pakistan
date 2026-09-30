import { gsap, ScrollTrigger, $, $$, isMobile, finePointer, reduced } from '../core.js';

/* Hero: the classic cookie sits in a warm glow; scrolling breaks it in two and
   real-texture crumbs spill out, revealing the brand promise. */
export function initHero(burst) {
  const root = $('#hero');
  const pin = $('.hero-pin', root);
  const cookie = $('.hero-cookie', root);
  const whole = $('.hc-goo', root);
  const L = $('.hc-l', root), R = $('.hc-r', root);
  const words = $$('.ht-word', root);
  const stacks = $$('.hs', root);
  const after = $('.hero-after', root);
  gsap.set(cookie, { yPercent: -50 });

  // --- idle life: stacks bob, drift with the pointer (CSS `translate`, so it never fights GSAP transforms)
  const m = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  if (finePointer()) addEventListener('mousemove', (e) => { m.x = e.clientX / innerWidth - 0.5; m.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  const seeds = stacks.map(() => Math.random() * 6);
  const drop = $('.hc-drop', root);
  let spin = 0, calm = 0; // the cookie turns slowly on its own, and stops as you start breaking it
  let visible = true;
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (s) => (visible = s.isActive) });
  gsap.ticker.add((t) => {
    if (!visible || reduced()) return;
    cur.x += (m.x - cur.x) * 0.06; cur.y += (m.y - cur.y) * 0.06;
    stacks.forEach((s, i) => {
      const d = +s.dataset.depth;
      s.style.translate = `${(-cur.x * 60 * d).toFixed(1)}px ${(-cur.y * 40 * d + Math.sin(t * 0.9 + seeds[i]) * 10).toFixed(1)}px`;
    });
    cookie.style.translate = `${(cur.x * 18).toFixed(1)}px ${(cur.y * 12 + Math.sin(t * 0.8) * 6).toFixed(1)}px`;
    spin += 0.12 * (1 - calm);
    cookie.style.rotate = `${(spin + cur.x * 8).toFixed(2)}deg`;
  });

  // --- intro (played once the loader hands over)
  gsap.set(words, { yPercent: 110 });
  gsap.set(stacks, { scale: 0, autoAlpha: 0 });
  gsap.set(['.hero-foot', '.hero-scroll'], { autoAlpha: 0, y: 20 });
  gsap.set(drop, { y: () => -innerHeight * 1.2, rotate: -140 });
  gsap.set('.hc-shadow', { scale: 0.2, autoAlpha: 0 });
  // stacks fly in from beyond the edges, spinning
  const from = (i) => { const r = stacks[i].getBoundingClientRect(); const dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2; return { x: dx * 1.6, y: dy * 1.6 }; };
  const play = () => gsap.timeline()
    // the cookie drops in, squashes on landing, bounces back
    .to(drop, { y: 0, rotate: 0, duration: 0.85, ease: 'power3.in' }, 0)
    .to('.hc-shadow', { scale: 1, autoAlpha: 1, duration: 0.85, ease: 'power3.in' }, 0)
    .to(drop, { scaleY: 0.82, scaleX: 1.12, duration: 0.12, ease: 'power2.out' }, 0.85)
    .add(() => burst(cookie.getBoundingClientRect(), isMobile() ? 18 : 30, 0.7), 0.85)
    .to(drop, { scaleY: 1, scaleX: 1, duration: 0.9, ease: 'elastic.out(1.2, .35)' }, 0.97)
    .fromTo(words, { yPercent: 110, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'back.out(1.7)', stagger: 0.09 }, 0.55)
    .fromTo(stacks, { x: (i) => from(i).x, y: (i) => from(i).y, rotate: (i) => (i % 2 ? 220 : -220), scale: 0.6, autoAlpha: 0 },
      { x: 0, y: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1.3, ease: 'expo.out', stagger: 0.08 }, 0.8)
    .to(['.hero-foot', '.hero-scroll'], { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }, 1.2);

  // --- scroll: break the cookie
  const out = (i) => {
    const r = stacks[i].getBoundingClientRect();
    const dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
    return { x: dx * 1.4, y: dy * 1.2 - innerHeight * 0.2 };
  };
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.to(words, { yPercent: -120, autoAlpha: 0, duration: 0.22, stagger: 0.02, ease: 'power2.in' }, 0)
    .to(['.hero-foot', '.hero-scroll'], { autoAlpha: 0, y: -30, duration: 0.14 }, 0)
    .to(stacks, { x: (i) => out(i).x, y: (i) => out(i).y, rotate: (i) => (i % 2 ? 40 : -40), autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, 0.02)
    .to(cookie, { scale: isMobile() ? 1.2 : 1.35, y: () => -innerHeight * 0.06, duration: 0.26, ease: 'power2.inOut' }, 0)
    // the crack
    .set(whole, { autoAlpha: 0 }, 0.28)
    .fromTo(L, { x: 0, rotate: 0 }, { x: () => -innerWidth * 0.015, rotate: -3, duration: 0.05, ease: 'power3.out', immediateRender: false }, 0.28)
    .fromTo(R, { x: 0, rotate: 0 }, { x: () => innerWidth * 0.015, rotate: 3, duration: 0.05, ease: 'power3.out', immediateRender: false }, 0.28)
    // ...then it falls apart
    .to(L, { x: () => -innerWidth * 0.62, y: () => innerHeight * 0.18, rotate: -34, duration: 0.42, ease: 'power2.in' }, 0.36)
    .to(R, { x: () => innerWidth * 0.62, y: () => innerHeight * 0.22, rotate: 30, duration: 0.42, ease: 'power2.in' }, 0.36)
    .to('.hc-shadow', { autoAlpha: 0, duration: 0.1 }, 0.3)
    .to('.hero-glow', { scale: 1.6, autoAlpha: 0.5, duration: 0.5 }, 0.3)
    .fromTo(after, { autoAlpha: 0, scale: 0.86 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out', immediateRender: false }, 0.48)
    .to({}, { duration: 0.22 });
  // crumbs spill the moment the (smoothed) playhead crosses the crack, only when moving forward
  let prev = 0;
  tl.eventCallback('onUpdate', () => {
    const t = tl.time();
    calm = Math.min(1, t / 0.2);
    if (prev < 0.285 && t >= 0.285) burst(cookie.getBoundingClientRect(), isMobile() ? 45 : 80);
    prev = t;
  });
  ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.8, animation: tl, invalidateOnRefresh: true });
  return play;
}
