// Interface behaviour shared by every page: header, menu, tabs, accordions, demo forms.
import { gsap, reduced } from './motion.js';
import { lang } from './i18n.js';

// Header gets a solid background after the first screen and hides while scrolling down
export function header() {
  const el = document.querySelector('[data-header]');
  if (!el) return;
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    el.classList.toggle('is-scrolled', y > 40);
    el.classList.toggle('is-hidden', y > last && y > 400 && !document.body.classList.contains('menu-open'));
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Full-screen mobile menu with a staggered entrance
export function menu() {
  const btn = document.querySelector('[data-menu-btn]');
  const panel = document.querySelector('[data-menu]');
  if (!btn || !panel) return;
  const links = panel.querySelectorAll('[data-menu-item]');
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', lang === 'uk' ? (open ? 'Закрити меню' : 'Відкрити меню') : open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    panel.toggleAttribute('inert', !open);
    if (open && !reduced) {
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.15 });
    }
  };
  panel.setAttribute('inert', '');
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
}

// Sticky call to action on phones, shown after the hero and hidden near the booking form
export function stickyCta() {
  const cta = document.querySelector('[data-sticky-cta]');
  const hero = document.querySelector('[data-hero]');
  if (!cta || !hero) return;
  const target = document.querySelector(cta.dataset.stickyCta);
  let pastHero = false;
  let nearTarget = false;
  const update = () => cta.classList.toggle('is-visible', pastHero && !nearTarget);
  new IntersectionObserver(([e]) => {
    pastHero = !e.isIntersecting;
    update();
  }).observe(hero);
  if (target)
    new IntersectionObserver(([e]) => {
      nearTarget = e.isIntersecting;
      update();
    }).observe(target);
}

// Tabs: [data-tabs] with [role=tab][aria-controls] and [role=tabpanel]
export function tabs() {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const list = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      list.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        panel.hidden = !on;
        if (on && !reduced) gsap.fromTo(panel, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
      });
      root.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
    };
    list.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return;
        const next = list[(i + dir + list.length) % list.length];
        next.focus();
        select(next);
      });
    });
  });
}

// Accordion: [data-accordion] button[aria-controls] toggles a region that animates its height
export function accordions() {
  document.querySelectorAll('[data-accordion] button[aria-controls]').forEach((btn) => {
    const region = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      region.classList.toggle('is-open', open);
    });
  });
}

// Demo forms: validate, then swap the form for its success message (no backend)
export function demoForms() {
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const done = document.getElementById(form.dataset.demoForm);
      form.hidden = true;
      done.hidden = false;
      done.focus();
      if (!reduced) gsap.from(done, { opacity: 0, y: 24, duration: 0.7, ease: 'expo.out' });
    });
  });
}

// Horizontal rows on phones: arrow buttons scroll the row by one card
export function rowControls() {
  document.querySelectorAll('[data-row]').forEach((root) => {
    const track = root.querySelector('[data-row-track]');
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 16;
    root.querySelector('[data-row-prev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    root.querySelector('[data-row-next]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  });
}

export function year() {
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
}

export function initUI() {
  header();
  menu();
  stickyCta();
  tabs();
  accordions();
  demoForms();
  rowControls();
  year();
}
