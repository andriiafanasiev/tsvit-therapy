// Motion helpers built on GSAP + Lenis. Everything here is opt-in through data attributes
// and is skipped when the visitor prefers reduced motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (reduced) document.documentElement.classList.add('reduced');

let lenis = null;

export function smoothScroll() {
  if (reduced) return null;
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function scrollToTarget(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.2 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}

// In-page anchors go through Lenis so the scroll stays smooth and ScrollTrigger stays in sync
export function anchors() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2 || !document.querySelector(id)) return;
    e.preventDefault();
    scrollToTarget(id);
  });
}

// [data-split]: heading lines rise out of a mask the first time they enter the viewport
export function splitReveals(root = document) {
  const els = root.querySelectorAll('[data-split]');
  if (reduced) return els.forEach((el) => (el.style.visibility = 'visible'));
  document.fonts.ready.then(() => {
    els.forEach((el) => {
      const delay = Number(el.dataset.splitDelay || 0);
      const immediate = el.dataset.split === 'load';
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.09,
            delay,
            scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });
  });
}

// [data-scrub]: words light up one by one as the paragraph scrolls through the viewport
export function scrubText(root = document) {
  if (reduced) return;
  root.querySelectorAll('[data-scrub]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words' });
    gsap.fromTo(
      split.words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    );
  });
}

// [data-parallax="-12"]: element drifts by that many percent of its height while in view
export function parallax(root = document) {
  if (reduced) return;
  root.querySelectorAll('[data-parallax]').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -Number(el.dataset.parallax) },
      {
        yPercent: Number(el.dataset.parallax),
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

// [data-reveal]: image unmasks from the bottom edge
export function imageReveals(root = document) {
  if (reduced) return;
  root.querySelectorAll('[data-reveal]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' });
    if (img) tl.from(img, { scale: 1.25, duration: 1.6, ease: 'expo.out' }, 0.1);
  });
}

// [data-count="38"]: number counts up once, keeps any suffix in data-suffix
export function counters(root = document) {
  root.querySelectorAll('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const fmt = (n) => Math.round(n).toLocaleString('uk-UA') + suffix;
    if (reduced) return (el.textContent = fmt(end));
    const obj = { v: 0 };
    el.textContent = fmt(0);
    gsap.to(obj, {
      v: end,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = fmt(obj.v)),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

// [data-magnetic]: buttons lean towards the cursor on desktop
export function magnetic(root = document) {
  if (reduced || !finePointer) return;
  root.querySelectorAll('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic || 0.35);
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * strength);
      yTo((e.clientY - r.top - r.height / 2) * strength);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

// Pinned horizontal scroll for desktop; on touch screens the track stays a native swipe row
export function horizontalScroll(section, track) {
  if (!section || !track || reduced) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const distance = () => track.scrollWidth - window.innerWidth + 64;
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + distance(),
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
  });
}

// Small dot that follows the pointer and grows with a label over [data-cursor] elements
export function cursor() {
  if (reduced || !finePointer) return;
  const dot = document.createElement('div');
  dot.className = 'cursor';
  dot.innerHTML = '<span class="cursor-label"></span>';
  document.body.append(dot);
  const label = dot.firstChild;
  const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener('pointermove', (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
  });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor]');
    dot.classList.toggle('is-active', Boolean(t));
    label.textContent = t ? t.dataset.cursor : '';
  });
  document.documentElement.addEventListener('pointerleave', () => dot.classList.add('is-hidden'));
  document.documentElement.addEventListener('pointerenter', () => dot.classList.remove('is-hidden'));
}

export function initMotion() {
  smoothScroll();
  anchors();
  splitReveals();
  scrubText();
  parallax();
  imageReveals();
  counters();
  magnetic();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
