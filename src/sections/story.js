import { gsap, ScrollTrigger, $, $$, isMobile } from '../core.js';
import { PK, NEIGHBOURS, PTS, CONTEXT } from '../data/map.js';
import { STOPS } from '../data/content.js';

/* words of the opening question light up as you read */
export function initIntro() {
  const p = $('.intro-words');
  p.innerHTML = p.textContent.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
  gsap.to($$('.w', p), { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: 0.5 } });
  gsap.from('.intro-cols p', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.intro-cols', start: 'top 85%' } });
}

/* camera per stop: [centerX, centerY, width] in map units */
const VIEWS = {
  giki: [705, 290, 95], chaklala: [714, 296, 60], f11: [718, 302, 36], blue: [720, 303, 32], i8: [721, 304, 32],
  johar: [760, 395, 230], mmalam: [772, 428, 170], fsd: [755, 425, 210], psh: [705, 390, 360], mul: [700, 420, 400], grw: [705, 410, 420], khi: [520, 500, 1010],
};

export function initJourney() {
  const sec = $('.journey');
  const pin = $('.journey-pin', sec);
  const svg = $('.map', sec);
  const mapBox = $('.journey-map', sec);
  const cards = $('.jc-cards', sec);
  const num = $('[data-stop-n]', sec);
  const route = $('.map-route', svg), routeBg = $('.map-route-bg', svg);
  $('.map-pk', svg).setAttribute('d', PK);
  $('.map-nb', svg).setAttribute('d', NEIGHBOURS);
  $$('.map-dots', svg).forEach((p) => p.setAttribute('d', PK));
  const dotsFine = $('.map-dots.fine', svg), dotsCoarse = $('.map-dots.coarse', svg);
  const ctx = CONTEXT.filter(([t]) => t !== 'Karachi').map(([t, x, y, a, b]) => {
    const el = document.createElement('div');
    el.className = 'ctx-label' + (t === t.toUpperCase() ? ' is-region' : '');
    el.textContent = t;
    mapBox.appendChild(el);
    return { el, x, y, a, b };
  });

  // --- route: gentle arcs between stops, alternating sides
  const P = STOPS.map((s) => PTS[s.k]);
  let d = `M${P[0][0]} ${P[0][1]}`;
  const segLen = [0];
  const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  svg.appendChild(tmp);
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1], [x1, y1] = P[i];
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0;
    const bend = (i % 2 ? 0.16 : -0.16);
    const seg = ` Q${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${x1} ${y1}`;
    d += seg;
    tmp.setAttribute('d', d);
    segLen.push(tmp.getTotalLength());
  }
  tmp.remove();
  const total = segLen[segLen.length - 1];
  route.setAttribute('d', d); routeBg.setAttribute('d', d);
  route.style.strokeDasharray = `${total} ${total}`;

  // --- pins (svg) + labels (html, so text stays crisp at any zoom)
  const NS = 'http://www.w3.org/2000/svg';
  const pinG = $('.map-pins', svg);
  const pins = STOPS.map((s, i) => {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'pin');
    const ring = document.createElementNS(NS, 'circle'); ring.setAttribute('class', 'pin-ring');
    const dot = document.createElementNS(NS, 'circle'); dot.setAttribute('class', 'pin-dot');
    [ring, dot].forEach((c) => { c.setAttribute('cx', P[i][0]); c.setAttribute('cy', P[i][1]); });
    g.append(ring, dot); pinG.appendChild(g);
    const label = document.createElement('div');
    label.className = 'pin-label' + (s.next ? ' is-next' : '');
    label.textContent = s.next ? '?' : s.city;
    mapBox.appendChild(label);
    return { g, ring, dot, label };
  });

  // --- chapter cards
  cards.innerHTML = STOPS.map((s) => `<article class="jc-card"><h3><span class="line"><span>${s.city}</span></span></h3><span class="area">${s.area}</span><p>${s.text}</p></article>`).join('');
  const C = $$('.jc-card', cards);
  gsap.set(C, { autoAlpha: 0 });
  let active = -1;
  const setActive = (i) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    if (active > -1) gsap.to(C[active], { autoAlpha: 0, y: -30 * dir, duration: 0.35, ease: 'power2.in', overwrite: true });
    active = i;
    const c = C[i];
    gsap.set(c, { autoAlpha: 1, y: 0 });
    gsap.fromTo($('.line > span', c), { yPercent: 110 * dir }, { yPercent: 0, duration: 0.7, ease: 'power3.out', delay: 0.15, overwrite: true });
    gsap.fromTo([$('.area', c), $('p', c)], { autoAlpha: 0, y: 20 * dir }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.25, overwrite: true });
    num.textContent = String(Math.min(i + 1, STOPS.length - 1)).padStart(2, '0');
    pins.forEach((p, j) => p.g.classList.toggle('is-on', j === i));
  };

  // --- camera + drawing, driven by a smoothed scroll value
  const N = STOPS.length;
  const ease = gsap.parseEase('power2.inOut');
  const state = { target: 0, u: 0 };
  let W = 1, H = 1;
  const measure = () => { const r = mapBox.getBoundingClientRect(); W = r.width; H = r.height; };
  measure(); addEventListener('resize', () => { measure(); render(true); });

  const view = (k) => VIEWS[k];
  const render = () => {
    const u = state.u;
    const i = Math.min(N - 2, Math.floor(u));
    const f = u - i;
    const t = ease(Math.min(1, f / 0.62)); // travel, then linger on the stop
    const a = view(STOPS[i].k), b = view(STOPS[i + 1].k);
    // zoom in log-space so it feels like a camera, not a slide
    const w = Math.exp(Math.log(a[2]) + (Math.log(b[2]) - Math.log(a[2])) * t);
    const cx = a[0] + (b[0] - a[0]) * t, cy = a[1] + (b[1] - a[1]) * t;
    const mobile = isMobile();
    const aspect = W / H;
    let vw = w, vh = w / aspect;
    if (mobile && vh < w * 0.9) { vh = w * 0.9; vw = vh * aspect; }
    svg.setAttribute('viewBox', `${(cx - vw / 2).toFixed(2)} ${(cy - vh / 2).toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`);
    const drawn = segLen[i] + (segLen[i + 1] - segLen[i]) * t;
    route.style.strokeDashoffset = total - drawn;
    // pin sizes stay constant on screen
    const unit = vw / W;
    route.style.strokeWidth = (3.5 * unit).toFixed(3);
    const cur = t > 0.5 ? i + 1 : i;
    pins.forEach((p, j) => {
      const reached = drawn >= segLen[j] - 0.01;
      const r = (j === cur ? 7 : 5) * unit * (reached ? 1 : 0);
      p.dot.setAttribute('r', r.toFixed(3)); p.ring.setAttribute('r', (7 * unit * (reached ? 1 : 0)).toFixed(3));
      // label near the pin, only for the current stop (+ the far ones when zoomed out)
      const sx = (P[j][0] - (cx - vw / 2)) / vw * W, sy = (P[j][1] - (cy - vh / 2)) / vh * H;
      const show = reached && (j === cur || (w > 140 && j > 4) || (j === 0 && w < 140 && cur < 5));
      p.label.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -170%)`;
      p.label.style.opacity = show ? (j === cur ? 1 : 0.55) : 0;
    });
    ctx.forEach((c) => {
      const sx = (c.x - (cx - vw / 2)) / vw * W, sy = (c.y - (cy - vh / 2)) / vh * H;
      const o = Math.min(1, (w - c.a) / (c.a * 0.25 + 10), (c.b - w) / (c.b * 0.25));
      c.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%)`;
      c.el.style.opacity = Math.max(0, o).toFixed(2);
    });
    const fineO = Math.max(0, Math.min(1, (220 - w) / 120));
    dotsFine.style.opacity = fineO; dotsCoarse.style.opacity = 1 - fineO;
    setActive(cur);
  };

  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom',
    onUpdate: (st) => { state.target = st.progress * (N - 1 - 0.0001); },
  });
  let last = -1;
  gsap.ticker.add(() => {
    state.u += (state.target - state.u) * 0.085;
    if (Math.abs(state.u - last) < 0.0004) return;
    last = state.u;
    render();
  });
  render();

  // entrance of the map itself
  gsap.from('.map-pk', { autoAlpha: 0, duration: 1.2, scrollTrigger: { trigger: sec, start: 'top 60%' } });
  gsap.from('.journey-copy > *', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 55%' } });
}
