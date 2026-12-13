import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { topics, therapists, formats, img, uah } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced, scrollToTarget } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);
const icon = (d) => `<svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

// Request cards
document.querySelector('[data-topics]').innerHTML = topics
  .map(
    (x) => `
  <a href="#match" class="topic" data-topic-link="${x.id}">
    <span class="t-icon">${icon(x.icon)}</span>
    <span><span class="block text-2xl font-medium tracking-tight">${t(x.name)}</span><p class="mt-2 text-forest/65 transition-colors duration-500">${t(x.text)}</p></span>
  </a>`,
  )
  .join('');

// Team
const card = (p) => `
  <article class="therapist">
    <div class="t-photo"><img src="${img(p.photo, 700, 525)}" alt="${t(p.name)}" loading="lazy" /></div>
    <div class="flex grow flex-col px-4 pb-4 pt-5">
      <div class="flex items-start justify-between gap-4">
        <div><h3 class="text-2xl font-medium tracking-tight">${t(p.name)}</h3><p class="mt-1 text-sm text-forest/60">${t(p.approach)} · ${p.years} ${L('years', 'років')}</p></div>
        <p class="shrink-0 text-right text-lg">${uah(p.price)}</p>
      </div>
      <p class="mt-4 grow text-[15px] leading-relaxed text-forest/70">${t(p.bio)}</p>
      <div class="mt-5 flex flex-wrap gap-1.5">${p.topics.map((id) => `<span class="tag">${t(topics.find((x) => x.id === id).name)}</span>`).join('')}${p.formats.map((f) => `<span class="tag bg-sage/35">${t(formats[f])}</span>`).join('')}</div>
      <button type="button" class="btn btn-forest mt-6 justify-center" data-book-with="${p.id}">${L('Book a call with', 'Записатися до')} ${t(p.name).split(' ')[0]}</button>
    </div>
  </article>`;
document.querySelector('[data-team]').innerHTML =
  therapists.map(card).join('') +
  `<a href="#book" class="group flex flex-col justify-between rounded-[32px] bg-clay/35 p-8 transition-colors duration-500 hover:bg-clay">
    <span class="grid size-14 place-items-center rounded-full bg-white text-2xl transition-transform duration-500 group-hover:rotate-45">↗</span>
    <span><span class="block text-3xl font-light leading-tight tracking-tight">${L('Not sure who to choose?', 'Не знаєте, кого обрати?')}</span><span class="mt-3 block text-forest/70">${L('Book a free 15-minute call and we will match you with the right therapist.', 'Запишіться на безкоштовний дзвінок, і ми підберемо вам терапевта.')}</span></span>
  </a>`;

// Booking select
const select = document.querySelector('[data-therapist-select]');
select.innerHTML =
  `<option value="">${L('Help me choose', 'Допоможіть обрати')}</option>` +
  therapists.map((p) => `<option value="${p.id}">${t(p.name)} · ${t(p.approach)}</option>`).join('');
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-book-with]');
  if (!b) return;
  select.value = b.dataset.bookWith;
  scrollToTarget('#book');
});

// Matcher
const state = { topic: 'anxiety', format: 'any' };
const topicsEl = document.querySelector('[data-match-topics]');
const formatsEl = document.querySelector('[data-match-formats]');
const results = document.querySelector('[data-match-results]');
topicsEl.innerHTML = topics.map((x) => `<button type="button" class="chip" data-mt="${x.id}">${t(x.name)}</button>`).join('');
formatsEl.innerHTML = [['any', L('Either', 'Будь-як')], ['online', t(formats.online)], ['office', t(formats.office)]]
  .map(([id, name]) => `<button type="button" class="chip" data-mf="${id}">${name}</button>`)
  .join('');
const renderMatch = (animate) => {
  topicsEl.querySelectorAll('[data-mt]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mt === state.topic)));
  formatsEl.querySelectorAll('[data-mf]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mf === state.format)));
  const list = therapists.filter((p) => p.topics.includes(state.topic) && (state.format === 'any' || p.formats.includes(state.format)));
  results.innerHTML = list.length
    ? `<p class="text-sm text-mist/60">${L(`${list.length} ${list.length === 1 ? 'therapist fits' : 'therapists fit'}`, `Підходить: ${list.length}`)}</p>` +
      list
        .map(
          (p) => `<div class="match-card">
        <img src="${img(p.photo, 160, 160)}" alt="" class="size-16 shrink-0 rounded-[18px] object-cover" loading="lazy" />
        <div class="grow"><p class="text-lg font-medium">${t(p.name)}</p><p class="text-sm text-mist/60">${t(p.approach)} · ${p.formats.map((f) => t(formats[f])).join(', ')} · ${uah(p.price)}</p></div>
        <button type="button" class="chip shrink-0" data-book-with="${p.id}">${L('Book', 'Записатися')}</button>
      </div>`,
        )
        .join('')
    : `<p class="rounded-[24px] bg-mist/8 p-5 text-mist/75">${L('Nobody matches both answers exactly. Book a free call and we will find the right person together.', 'Нікого точно під обидві відповіді. Запишіться на безкоштовний дзвінок, і ми разом знайдемо фахівця.')}</p>`;
  if (animate && !reduced) gsap.from(results.children, { opacity: 0, y: 16, duration: 0.6, stagger: 0.06, ease: 'expo.out' });
};
topicsEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-mt]');
  if (b) (state.topic = b.dataset.mt), renderMatch(true);
});
formatsEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-mf]');
  if (b) (state.format = b.dataset.mf), renderMatch(true);
});
document.querySelector('[data-topics]').addEventListener('click', (e) => {
  const a = e.target.closest('[data-topic-link]');
  if (a) (state.topic = a.dataset.topicLink), renderMatch(true);
});
renderMatch(false);

// Box breathing: 4 in, 4 hold, 4 out, 4 hold
const circle = document.querySelector('[data-breath-circle]');
const label = document.querySelector('[data-breath-label]');
const btn = document.querySelector('[data-breath-btn]');
const phases = [L('Breathe in', 'Вдих'), L('Hold', 'Затримка'), L('Breathe out', 'Видих'), L('Hold', 'Затримка')];
let timer = null;
let phase = 0;
const tick = () => {
  label.textContent = phases[phase];
  circle.classList.toggle('is-in', phase === 0 || phase === 1);
  phase = (phase + 1) % 4;
};
btn.addEventListener('click', () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
    circle.classList.remove('is-in');
    label.textContent = '';
    btn.textContent = L('Start', 'Почати');
    return;
  }
  phase = 0;
  tick();
  timer = setInterval(tick, 4000);
  btn.textContent = L('Stop', 'Зупинити');
});

initUI();
langSwitch();
initMotion();

const heroIn = document.querySelectorAll('.hero-in');
if (reduced) heroIn.forEach((el) => (el.style.opacity = 1));
else {
  gsap.to(heroIn, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.5 });
  gsap.from('.hero-photo', { clipPath: 'inset(12% 12% 12% 12% round 44px)', duration: 1.6, ease: 'expo.inOut', delay: 0.2 });
  gsap.from('.hero-photo img', { scale: 1.25, duration: 2, ease: 'expo.out', delay: 0.3 });
  gsap.from('.float-card', { opacity: 0, y: 30, duration: 1, ease: 'back.out(1.6)', stagger: 0.15, delay: 1.1 });
}
