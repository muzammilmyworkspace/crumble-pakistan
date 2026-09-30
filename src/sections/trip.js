import { gsap, ScrollTrigger, $, $$, isMobile } from '../core.js';
import { PK, PTS } from '../data/map.js';
import { STOPS } from '../data/content.js';
import * as ART from '../art/art.js';

/* The road trip: the Crumble car drives from a GIKI dorm room to every branch.
   Scroll = distance. The car eases into each stop, the store lights up, the
   card tells that chapter, and the sky runs from dawn to night. */

const SCENE = {
  giki: { mid: 'hills' },
  chaklala: { mid: 'skyline', plane: true, cookies: ['classic-chocolate-chip-stack', 'chocolate-chip-walnut-stack', 'double-chocolate-stack'] },
  f11: { mid: 'faisal', cookies: ['lotus-lava-stack', 'classic-chocolate-chip-stack', 'midnight-cookies-cream-stack'] },
  blue: { mid: 'skyline', cookies: ['chocolate-hazelnut-filled-stack', 'peanut-butter-stack', 'lotus-lava-stack'] },
  i8: { mid: 'hills', cookies: ['double-chocolate-stack', 'kunafa-chocolate-stack', 'classic-chocolate-chip-stack'] },
  johar: { mid: 'minar', cookies: ['classic-chocolate-chip-stack', 'lotus-lava-stack', 'kunafa-chocolate-stack'] },
  mmalam: { mid: 'skyline', cookies: ['midnight-cookies-cream-stack', 'chocolate-hazelnut-filled-stack', 'double-chocolate-stack'] },
  fsd: { mid: 'ghanta', cookies: ['peanut-butter-stack', 'classic-chocolate-chip-stack', 'chocolate-chip-walnut-stack'] },
  psh: { mid: 'khyber', cookies: ['kunafa-chocolate-stack', 'double-chocolate-stack', 'lotus-lava-stack'] },
  mul: { mid: 'multan', cookies: ['lotus-lava-stack', 'chocolate-hazelnut-filled-stack', 'classic-chocolate-chip-stack'] },
  grw: { mid: 'skyline', cookies: ['classic-chocolate-chip-stack', 'midnight-cookies-cream-stack', 'peanut-butter-stack'] },
  khi: { mid: 'skyline' },
};
/* green motorway signs on the legs between cities */
const SIGNS = { 0: ['M-1', ['RAWALPINDI', 'next exit']], 4: ['M-2', ['LAHORE', 'straight on']], 6: ['M-3', ['FAISALABAD', 'keep left']], 7: ['M-1', ['PESHAWAR', 'next exit']], 8: ['M-4', ['MULTAN', 'straight on']], 9: ['N-5', ['GUJRANWALA', 'GT Road']], 10: ['N-5', ['YOUR CITY', 'coming soon']] };

/* sky keyframes along the trip: [u, top, bottom, night 0..1, sunY 0..1] */
const SKY = [
  [0, '#f9c9a4', '#fbeee0', 0, 0.75], [2.5, '#9fd0f6', '#eef6ff', 0, 0.25], [6, '#8cc6f2', '#e8f4ff', 0, 0.12],
  [8.2, '#f5c07e', '#fde6c4', 0.05, 0.4], [9.6, '#e8806a', '#f9c79a', 0.25, 0.75], [10.6, '#2a2476', '#8a5d9e', 0.75, 1.1], [11, '#0a0a3e', '#252585', 1, 1.2],
];
const lerpC = (a, b, t) => gsap.utils.interpolate(a, b, t);

export function initTrip() {
  const sec = $('.trip'), pin = $('.trip-pin', sec);
  const near = $('.trip-near', sec), mid = $('.trip-mid', sec);
  const sky = $('.trip-sky', sec), stars = $('.trip-stars', sec), sun = $('.trip-sun', sec);
  const hillsFar = $('.trip-hills.far', sec), hillsNear = $('.trip-hills.near', sec);
  const road = $('.trip-road', sec), carBox = $('.trip-car', sec), truckBox = $('.trip-truck', sec);
  const cloudsBox = $('.trip-clouds', sec);
  const N = STOPS.length;

  // ---------- paint ----------
  carBox.insertAdjacentHTML('afterbegin', ART.car());
  truckBox.innerHTML = ART.truck();
  const wheels = $$('.car-wheel', carBox), beam = $('.car-beam', carBox);
  const tWheels = $$('.truck-wheel', truckBox);
  gsap.set([...wheels, ...tWheels], { transformOrigin: '50% 50%' });
  const hillSVG = (fill) => `url("data:image/svg+xml,${encodeURIComponent(ART.landmark('hills', fill).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}")`;
  hillsFar.style.backgroundImage = hillSVG('#c9ccf2');
  hillsNear.style.backgroundImage = hillSVG('#aeb3e8');
  for (let i = 0; i < 7; i++) {
    const c = document.createElement('i');
    c.style.cssText = `left:${(i * 37) % 100}%;top:${6 + ((i * 13) % 26)}%;width:${9 + (i % 3) * 5}rem`;
    cloudsBox.appendChild(c);
  }

  const stops = STOPS.map((s, i) => {
    const sc = SCENE[s.k];
    const el = document.createElement('div');
    el.className = 'stop' + (s.k === 'giki' ? ' is-giki' : '') + (s.next ? ' is-next' : '');
    el.innerHTML = s.next
      ? `<div class="billboard"><img src="/img/cut/classic-chocolate-chip.webp" alt="" /><b>Your city<br/>next?</b><span>Nationwide delivery today</span></div>`
      : (s.k === 'giki' ? ART.giki() : ART.store(sc.cookies));
    const plate = document.createElement('div');
    plate.className = 'plate';
    plate.innerHTML = `<b>${s.city}</b><span>${s.area}</span>`;
    el.appendChild(plate);
    near.appendChild(el);
    const lm = document.createElement('div');
    lm.className = `lm lm-${sc.mid}`;
    lm.innerHTML = ART.landmark(sc.mid, '#010197') + (sc.plane ? `<div class="lm-plane">${ART.landmark('plane', '#010197')}</div>` : '');
    mid.appendChild(lm);
    let sign = null;
    if (SIGNS[i]) {
      sign = document.createElement('div');
      sign.className = 'rsign';
      sign.innerHTML = ART.roadSign(...SIGNS[i]);
      near.appendChild(sign);
    }
    return { el, plate, lm, sign, glow: $('.store-glow', el), lit: $('.dorm-lit', el) };
  });
  const cityWins = $$('.city-win', mid);

  // ---------- layout ----------
  let VW, VH, STEP, CAR_X, STORE_X;
  const layout = () => {
    VW = innerWidth; VH = innerHeight;
    STEP = isMobile() ? VW * 1.25 : Math.max(VW * 0.95, 900);
    CAR_X = isMobile() ? VW * 0.04 : VW * 0.1;
    STORE_X = isMobile() ? VW * 0.42 : VW * 0.5;
    stops.forEach((s, i) => {
      s.el.style.left = `${i * STEP + STORE_X}px`;
      s.lm.style.left = `${i * STEP * 0.5 + STORE_X + (isMobile() ? VW * 0.1 : VW * 0.18)}px`;
      if (s.sign) s.sign.style.left = `${(i + 0.55) * STEP + STORE_X}px`;
    });
  };
  layout();

  // ---------- chapter cards ----------
  const cards = $('.jc-cards', sec), num = $('[data-stop-n]', sec);
  cards.innerHTML = STOPS.map((s) => `<article class="jc-card"><h3><span class="line"><span>${s.city}</span></span></h3><span class="area">${s.area}</span><p>${s.text}</p></article>`).join('');
  const C = $$('.jc-card', cards);
  gsap.set(C, { autoAlpha: 0 });
  let active = -1;
  const setActive = (i) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    if (active > -1) {
      gsap.to(C[active], { autoAlpha: 0, y: -24 * dir, duration: 0.3, ease: 'power2.in', overwrite: true });
      stops[active].el.classList.remove('is-here');
    }
    active = i;
    const c = C[i];
    gsap.set(c, { autoAlpha: 1, y: 0 });
    gsap.fromTo($('.line > span', c), { yPercent: 110 * dir }, { yPercent: 0, duration: 0.7, ease: 'power3.out', delay: 0.1, overwrite: true });
    gsap.fromTo([$('.area', c), $('p', c)], { autoAlpha: 0, y: 16 * dir }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.07, delay: 0.2, overwrite: true });
    num.textContent = String(Math.min(i + 1, N - 1)).padStart(2, '0');
    const st = stops[i];
    st.el.classList.add('is-here');
    gsap.fromTo(st.plate, { y: -30, autoAlpha: 0, rotate: -6 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.8, ease: 'elastic.out(1, .5)', overwrite: true });
    gsap.fromTo(st.el.firstElementChild, { scaleY: 0.94, scaleX: 1.04 }, { scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1, .4)', transformOrigin: '50% 100%', overwrite: true });
  };

  // ---------- minimap ----------
  const mini = $('.trip-mini svg', sec);
  $('.mini-pk', mini).setAttribute('d', PK);
  const P = STOPS.map((s) => PTS[s.k]);
  let d = `M${P[0][0]} ${P[0][1]}`;
  const segLen = [0];
  const miniRoute = $('.mini-route', mini), miniBg = $('.mini-route-bg', mini), dot = $('.mini-dot', mini);
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1], [x1, y1] = P[i];
    const bend = i % 2 ? 0.16 : -0.16;
    d += ` Q${((x0 + x1) / 2 - (y1 - y0) * bend).toFixed(1)} ${((y0 + y1) / 2 + (x1 - x0) * bend).toFixed(1)} ${x1} ${y1}`;
    miniRoute.setAttribute('d', d);
    segLen.push(miniRoute.getTotalLength());
  }
  miniBg.setAttribute('d', d);
  const total = segLen[segLen.length - 1];
  miniRoute.style.strokeDasharray = `${total} ${total}`;

  // ---------- smoke puffs ----------
  const exhaust = $('.exhaust', carBox);
  const puffs = Array.from({ length: 6 }, () => { const p = document.createElement('i'); exhaust.appendChild(p); return p; });
  let puffT = 0, puffI = 0;

  // ---------- render ----------
  const ease = gsap.parseEase('power2.inOut');
  const state = { target: 0, u: 0 };
  let lastPos = 0;
  const skyAt = (u) => {
    let k = 0; while (k < SKY.length - 2 && u > SKY[k + 1][0]) k++;
    const a = SKY[k], b = SKY[k + 1], t = gsap.utils.clamp(0, 1, (u - a[0]) / (b[0] - a[0]));
    return [lerpC(a[1], b[1], t), lerpC(a[2], b[2], t), a[3] + (b[3] - a[3]) * t, a[4] + (b[4] - a[4]) * t];
  };
  const render = (dt = 16) => {
    const u = state.u;
    const i = Math.min(N - 2, Math.floor(u)), f = u - i;
    const t = ease(Math.min(1, f / 0.62));
    const pos = (i + t) * STEP;
    const v = (pos - lastPos) / Math.max(dt, 1) * 16; lastPos = pos;
    near.style.transform = `translate3d(${(-pos).toFixed(1)}px,0,0)`;
    mid.style.transform = `translate3d(${(-pos * 0.5).toFixed(1)}px,0,0)`;
    hillsNear.style.backgroundPositionX = `${(-pos * 0.28).toFixed(1)}px`;
    hillsFar.style.backgroundPositionX = `${(-pos * 0.12).toFixed(1)}px`;
    cloudsBox.style.transform = `translate3d(${(-(pos * 0.05) % (VW * 1.5)).toFixed(1)}px,0,0)`;
    road.style.backgroundPositionX = `${(-pos).toFixed(1)}px`;
    // car: wheels roll with distance, body leans with acceleration, bumps on the road
    const rot = (pos / (2 * Math.PI * 33 * (carBox.offsetWidth / 540))) * 360;
    wheels.forEach((w) => gsap.set(w, { rotate: rot }));
    const lean = gsap.utils.clamp(-4, 4, -v * 0.08);
    gsap.set(carBox, { rotate: lean, y: Math.abs(v) > 0.5 ? Math.sin(pos * 0.05) * 1.5 : 0, transformOrigin: '60% 100%' });
    // exhaust when moving
    puffT += Math.abs(v);
    if (puffT > 60) {
      puffT = 0; const p = puffs[puffI++ % puffs.length];
      gsap.fromTo(p, { x: 0, y: 0, scale: 0.4, autoAlpha: 0.7 }, { x: -60 - Math.random() * 40, y: -20 - Math.random() * 20, scale: 1.8, autoAlpha: 0, duration: 1.1, ease: 'power1.out', overwrite: true });
    }
    // jingle truck passes the other way between Lahore and Faisalabad
    const tp = 6.3 * STEP;
    const tx = VW * 1.2 + (tp - pos) * 1.8;
    truckBox.style.transform = `translate3d(${tx.toFixed(1)}px,0,0)`;
    truckBox.style.visibility = tx > -VW && tx < VW * 1.4 ? 'visible' : 'hidden';
    tWheels.forEach((w) => gsap.set(w, { rotate: -(tx * 0.8) }));
    // sky
    const [top, bot, night, sunY] = skyAt(u);
    sky.style.background = `linear-gradient(${top}, ${bot})`;
    stars.style.opacity = night.toFixed(2);
    sun.style.transform = `translate3d(0, ${(sunY * VH * 0.6).toFixed(1)}px, 0)`;
    sun.style.background = night > 0.5 ? '#f4f1e1' : '#ffe2a6';
    sun.style.boxShadow = night > 0.5 ? '0 0 60px 10px rgba(244,241,225,.35)' : '0 0 90px 30px rgba(255,210,140,.55)';
    pin.style.setProperty('--night', night.toFixed(2));
    beam.style.opacity = Math.max(0, night * 1.2 - 0.2).toFixed(2);
    cityWins.forEach((w, k) => (w.style.opacity = night > 0.3 + (k % 5) * 0.08 ? '1' : '0'));
    stops.forEach((s) => { if (s.glow) s.glow.style.opacity = (night * 0.55).toFixed(2); });
    // minimap
    const drawn = segLen[i] + (segLen[i + 1] - segLen[i]) * t;
    miniRoute.style.strokeDashoffset = total - drawn;
    const pt = miniRoute.getPointAtLength(Math.max(0.01, drawn));
    dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1));
    setActive(t > 0.55 ? i + 1 : i);
  };

  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom',
    onUpdate: (st) => { state.target = st.progress * (N - 1 - 0.0001); },
    onRefresh: () => { layout(); render(); },
  });
  let visible = false;
  ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (visible = s.isActive) });
  gsap.ticker.add((time, dt) => {
    if (!visible) return;
    const prev = state.u;
    state.u += (state.target - state.u) * 0.07;
    if (Math.abs(state.u - prev) < 0.00005 && Math.abs(state.target - state.u) < 0.0005) return;
    render(dt);
  });
  render();

  // idle life: engine shudder, cookie on the roof wobbles, clouds breathe
  gsap.to($('.ill-car', carBox), { y: '-=2', duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to($('.car-cookie', carBox), { rotate: 4, transformOrigin: '50% 100%', duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.from('.trip-hud > *', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 55%' } });
}
