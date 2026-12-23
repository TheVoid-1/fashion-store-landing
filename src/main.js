import '@fontsource-variable/anybody/standard.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

// Size each giant word to fill its width, without letting it grow taller than the screen allows.
function fit() {
  for (const word of document.querySelectorAll('.word')) {
    const box = word.parentElement;
    const inHero = word.closest('.words');
    if (!box.clientWidth) continue;
    word.style.fontSize = '100px';
    let size = (100 * box.clientWidth * (inHero ? 0.965 : 1)) / word.offsetWidth;
    if (inHero) size = Math.min(size, box.closest('.stage').clientHeight * (innerHeight < 500 ? 0.8 : 0.98));
    word.style.fontSize = `${size}px`;
  }
}
document.fonts.load('900 100px "Anybody Variable"').finally(() => {
  fit();
  ScrollTrigger.refresh();
});
fit();
addEventListener('resize', fit);

const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // The words travel behind the model while the model holds still.
  const scrollTrigger = { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true };
  const timeline = gsap.timeline({ scrollTrigger, defaults: { ease: 'none' } });
  for (const track of document.querySelectorAll('.track')) {
    timeline.fromTo(track, { xPercent: +track.dataset.from }, { xPercent: +track.dataset.to, duration: 0.8 }, 0.08);
  }
  timeline.set({}, {}, 1);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
});
