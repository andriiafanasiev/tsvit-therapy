import './style.css';
import { topics, therapists, formatName, img } from './data.js';
import { initMotion, gsap, reduced } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const card = (t) => `
  <article class="w-[74vw] max-w-[300px] sm:w-[300px]">
    <a href="team.html#${t.id}" class="group block">
      <div class="overflow-hidden rounded-[24px]"><img src="${img(t.photo, 600, 750)}" alt="${t.name}" loading="lazy" class="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
      <h3 class="mt-4 text-xl">${t.name}</h3>
      <p class="mt-1 text-sm text-violet/60">${t.approach}, ${t.years} років практики</p>
    </a>
  </article>`;

document.querySelector('#team-track').innerHTML = therapists.map(card).join('');

// Request matcher: pick what bothers you, see who works with it
const chips = document.querySelector('#topics');
const result = document.querySelector('#match');
const picked = new Set();
chips.innerHTML = topics.map((t) => `<button type="button" class="chip" aria-pressed="false" data-topic="${t}">${t}</button>`).join('');
const renderMatch = () => {
  if (!picked.size) {
    result.innerHTML = '<p class="text-violet/60">Оберіть хоча б одну тему, і ми покажемо фахівців, які з нею працюють.</p>';
    return;
  }
  const scored = therapists
    .map((t) => ({ t, score: t.topics.filter((x) => picked.has(x)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  result.innerHTML = scored.length
    ? scored
        .map(
          ({ t }) => `
      <div class="flex items-center gap-4 rounded-[20px] bg-white p-3 pr-4">
        <img src="${img(t.photo, 160, 160)}" alt="" class="size-16 shrink-0 rounded-2xl object-cover" loading="lazy" />
        <div class="grow">
          <p class="text-lg">${t.name}</p>
          <p class="text-sm text-violet/60">${t.approach}. ${t.formats.map((f) => formatName[f]).join(', ')}</p>
        </div>
        <a href="?therapist=${t.id}#booking" data-pick="${t.id}" class="shrink-0 rounded-full bg-violet px-4 py-2.5 text-sm text-white">Записатися</a>
      </div>`,
        )
        .join('')
    : '<p class="text-violet/60">Підберемо фахівця вручну після короткої анкети.</p>';
  if (!reduced) gsap.from(result.children, { y: 16, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
};
chips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-topic]');
  if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(on));
  on ? picked.add(b.dataset.topic) : picked.delete(b.dataset.topic);
  renderMatch();
});
renderMatch();

// Booking: therapist list, preselect from ?therapist= or a matcher result
const select = document.querySelector('#therapist');
select.innerHTML += therapists.map((t) => `<option value="${t.id}">${t.name}, ${t.approach}</option>`).join('');
const preset = new URLSearchParams(location.search).get('therapist');
if (preset) select.value = preset;
result.addEventListener('click', (e) => {
  const a = e.target.closest('[data-pick]');
  if (!a) return;
  select.value = a.dataset.pick;
  document.querySelector('#topics-field').value = [...picked].join(', ');
});

// Breathing exercise: 3 cycles of 4-4-6 with a progress ring
const ring = document.querySelector('.breath-ring');
const label = document.querySelector('#breath-label');
const btn = document.querySelector('#breath-btn');
const arc = document.querySelector('#breath-arc');
const phases = [
  ['in', 'Вдих', 4000],
  ['hold', 'Пауза', 4000],
  ['out', 'Видих', 6000],
];
const CYCLES = 3;
const totalMs = CYCLES * 14000;
let timer = null;
let tween = null;
const stop = (text) => {
  clearTimeout(timer);
  timer = null;
  tween?.kill();
  ring.dataset.phase = 'out';
  label.textContent = text;
  btn.textContent = 'Почати ще раз';
};
btn.addEventListener('click', () => {
  if (timer) return stop('Зупинено');
  btn.textContent = 'Зупинити';
  gsap.set(arc, { strokeDashoffset: 1 });
  tween = gsap.to(arc, { strokeDashoffset: 0, duration: totalMs / 1000, ease: 'none' });
  let step = 0;
  const run = () => {
    if (step === CYCLES * phases.length) return stop('Готово. Як ви зараз?');
    const [phase, text, ms] = phases[step % phases.length];
    ring.dataset.phase = phase;
    label.textContent = text;
    step += 1;
    timer = setTimeout(run, ms);
  };
  run();
});

initUI();
initMotion();

if (!reduced) {
  // Hero frame opens to full bleed as you scroll
  gsap.to('.hero-frame', {
    clipPath: 'inset(0px 0px 0px 0px round 0px)',
    ease: 'none',
    scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom 30%', scrub: true },
  });
  gsap.from('.hero-frame img', { scale: 1.25, duration: 2.4, ease: 'expo.out' });
  gsap.from('.hero-fade', { opacity: 0, y: 20, duration: 1, delay: 0.8, stagger: 0.12, ease: 'expo.out' });

  // Stacked cards shrink a little as the next one slides over
  gsap.utils.toArray('.stack-card').forEach((c, i, all) => {
    if (i === all.length - 1) return;
    gsap.to(c, { scale: 0.94, opacity: 0.6, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 85%', end: 'top 30%', scrub: true } });
  });
}
