import './styles/main.css';
import { gsap, ScrollTrigger, initSmooth, lenis, $ } from './core.js';
import { createLoader, initHeader, initCursor, initCrumbs, initReveals, initSteps, initClients, initTestimonials, initHannan, initFooter } from './fx.js';
import { initHero } from './sections/hero.js';
import { initIntro, initJourney } from './sections/story.js';
import { initBake } from './sections/bake.js';
import { initFlavours, initBoxes } from './sections/menu.js';
import { TESTIMONIALS } from './data/content.js';

history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
const frame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
const imgReady = (src) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = src; });

async function boot() {
  const loader = createLoader();
  initSmooth();
  lenis.stop();
  gsap.ticker.lagSmoothing(500, 33);
  await Promise.all([document.fonts.ready, imgReady('/img/cut/classic-chocolate-chip.webp')]);
  loader.progress(15);
  initHeader(); initCursor();
  const burst = initCrumbs('/img/cut/classic-chocolate-chip.webp');

  let playHero = () => {};
  const steps = [
    () => (playHero = initHero(burst)),
    initIntro, initJourney, initBake, initFlavours, initBoxes, initSteps, initClients,
    () => initTestimonials(TESTIMONIALS), initHannan, initReveals, initFooter,
  ];
  for (let i = 0; i < steps.length; i++) {
    steps[i]();
    loader.progress(15 + ((i + 1) / steps.length) * 75);
    await frame();
  }
  // warm the first scenes so nothing pops in
  await Promise.race([Promise.all(['/img/photo/ingredients.webp', '/img/cut/lotus-lava-stack.webp', '/img/cut/double-chocolate-stack.webp'].map(imgReady)), new Promise((r) => setTimeout(r, 2500))]);
  ScrollTrigger.refresh();
  const heroCookie = $('.hero-cookie');
  gsap.set(heroCookie, { autoAlpha: 0 });
  await loader.finish(heroCookie);
  gsap.set(heroCookie, { autoAlpha: 1 });
  gsap.ticker.lagSmoothing(0);
  lenis.start();
  playHero();
}

boot();
addEventListener('load', () => ScrollTrigger.refresh());
