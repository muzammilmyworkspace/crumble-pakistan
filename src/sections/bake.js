import { gsap, ScrollTrigger, $, $$ } from '../core.js';

/* The bake: four real photographs, wiped in one after another while the story is told.
   The oven moment is a real photo too: a pale "raw" grade of the tray cross-fades to the
   golden bake under a warm glow, so it reads as photography, never illustration. */
export function initBake() {
  const sec = $('.bake');
  const S = $$('.scene', sec);
  const caps = $$('.cap', sec);
  const rail = $$('.bake-rail span', sec);
  const fill = $('.rail-fill', sec);

  // split caption headings into masked lines for the reveal
  caps.forEach((c) => { const h = $('h3', c); h.innerHTML = `<span class="line"><span>${h.innerHTML}</span></span>`; });

  // raw / baked tray: a static graded copy under the real photo (cheap cross-fade, no per-frame filter)
  const baked = $('.tray', sec);
  const raw = baked.cloneNode();
  raw.alt = '';
  raw.style.cssText = 'position:absolute;inset:0;filter:saturate(.35) brightness(1.3) contrast(.82) sepia(.18) blur(.4px)';
  baked.parentNode.insertBefore(raw, baked);
  baked.style.cssText = 'position:relative';

  const timerB = $('.oven-timer b', sec);
  const ring = $('.ot-ring', sec);
  const clock = { s: 720 };
  const drawClock = () => {
    const s = Math.max(0, Math.round(clock.s));
    timerB.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    ring.style.strokeDashoffset = 339.3 * (s / 720);
  };

  const wipeFrom = 'inset(100% 0% 0% 0%)', wipeTo = 'inset(0% 0% 0% 0%)';
  gsap.set(S.slice(1), { clipPath: wipeFrom });
  gsap.set(caps.slice(1), { autoAlpha: 0 });
  gsap.set($$('.spot', sec), { scale: 0, autoAlpha: 0 });
  gsap.set(baked, { autoAlpha: 0 });

  const capIn = (c, at) => tl.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, at)
    .fromTo($('.line > span', c), { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, at)
    .fromTo([$('.cap-n', c), $('p', c)], { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out', immediateRender: false }, at + 0.1);
  const capOut = (c, at) => tl.to(c, { autoAlpha: 0, y: -40, duration: 0.35, ease: 'power2.in' }, at).set(c, { y: 0 }, at + 0.36);
  const wipe = (s, at, dur = 0.9) => tl.fromTo(s, { clipPath: wipeFrom }, { clipPath: wipeTo, duration: dur, ease: 'power3.inOut', immediateRender: false }, at)
    .fromTo($('.scene-img', s), { scale: 1.25, yPercent: 8 }, { scale: 1.05, yPercent: 0, duration: dur + 0.4, ease: 'power2.out', immediateRender: false }, at);

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  // 01 ingredients: slow push-in, labels pop onto the real objects
  tl.fromTo($('.scene-img', S[0]), { scale: 1.18 }, { scale: 1.02, duration: 2.2 }, 0)
    .to($$('.spot', S[0]), { scale: 1, autoAlpha: 1, duration: 0.3, stagger: 0.18, ease: 'back.out(2.2)' }, 0.25)
    .fromTo($('.line > span', caps[0]), { yPercent: 110 }, { yPercent: 0, duration: 0.4, ease: 'power3.out' }, 0)
    .to($$('.spot', S[0]), { autoAlpha: 0, duration: 0.3 }, 1.9);
  capOut(caps[0], 1.95);
  // 02 scooped, into the oven
  wipe(S[1], 2.0);
  capIn(caps[1], 2.45);
  tl.to($('.scene-img', S[1]), { scale: 1.12, duration: 3, ease: 'power1.inOut' }, 2.9)
    .to('.oven-glow', { opacity: 0.95, duration: 0.6 }, 3.0)
    .to('.oven-heat', { opacity: 1, duration: 0.6 }, 3.0)
    .to('.oven-timer', { autoAlpha: 1, duration: 0.3 }, 3.1)
    .fromTo(clock, { s: 720 }, { s: 0, duration: 2.1, onUpdate: drawClock, immediateRender: false }, 3.2)
    .to(baked, { autoAlpha: 1, duration: 1.8, ease: 'power1.inOut' }, 3.4)
    .to('.oven-glow', { opacity: 0.25, duration: 0.6 }, 5.0)
    .to('.oven-heat', { opacity: 0, duration: 0.5 }, 5.1);
  capOut(caps[1], 5.4);
  tl.to('.oven-timer', { autoAlpha: 0, duration: 0.3 }, 5.4);
  // 03 broken open: a circular reveal like tearing into it
  tl.fromTo(S[2], { clipPath: 'circle(0% at 60% 55%)' }, { clipPath: 'circle(85% at 60% 55%)', duration: 1, ease: 'power3.inOut', immediateRender: false }, 5.5)
    .fromTo($('.scene-img', S[2]), { scale: 1.35, rotate: 4 }, { scale: 1.05, rotate: 0, duration: 1.6, ease: 'power2.out', immediateRender: false }, 5.5)
    .fromTo($$('.molten-row img', S[2]), { yPercent: 130, rotate: (i) => (i - 1) * 12 }, { yPercent: 0, rotate: (i) => (i - 1) * 3, duration: 0.8, stagger: 0.15, ease: 'back.out(1.4)', immediateRender: false }, 6.2);
  capIn(caps[2], 6.0);
  capOut(caps[2], 7.6);
  tl.to($$('.molten-row img', S[2]), { yPercent: -40, autoAlpha: 0, duration: 0.5, stagger: 0.06 }, 7.6);
  // 04 boxed
  wipe(S[3], 7.7, 1);
  capIn(caps[3], 8.2);
  tl.to($('.scene-img', S[3]), { scale: 1.15, duration: 1.5 }, 8.7).to({}, { duration: 0.3 });

  const D = tl.duration();
  const bounds = [0, 2.0, 5.5, 7.7];
  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.8, animation: tl, invalidateOnRefresh: true,
    onUpdate: (st) => {
      const t = st.progress * D;
      fill.style.transform = `scaleX(${st.progress})`;
      rail.forEach((r, i) => r.classList.toggle('is-on', t >= bounds[i] - 0.05 && (i === 3 || t < bounds[i + 1])));
    },
  });
  drawClock();
  rail[0].classList.add('is-on');

  // heat haze: slow rising shimmer, only while the oven is on screen
  const haze = gsap.to('.oven-heat', { backgroundPosition: '0 -200px, 120px 0', duration: 3, repeat: -1, ease: 'none', paused: true });
  ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? haze.play() : haze.pause()) });
}
