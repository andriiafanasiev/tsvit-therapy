import './style.css';
import { therapists, approaches, topics, formatName, img, uah } from './data.js';
import { initMotion, gsap, reduced } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const grid = document.querySelector('#team-grid');
const approachChips = document.querySelector('#f-approach');
const formatChips = document.querySelector('#f-format');
const topicSelect = document.querySelector('#f-topic');
const empty = document.querySelector('#team-empty');
const dialog = document.querySelector('#profile');
const state = { approach: 'all', format: 'all', topic: '' };

approachChips.innerHTML = ['all', ...approaches]
  .map((a) => `<button type="button" class="chip" data-approach="${a}">${a === 'all' ? 'Усі підходи' : a}</button>`)
  .join('');
formatChips.innerHTML = ['all', 'online', 'office']
  .map((f) => `<button type="button" class="chip" data-format="${f}">${f === 'all' ? 'Будь-який формат' : formatName[f]}</button>`)
  .join('');
topicSelect.innerHTML = '<option value="">Будь-яка тема</option>' + topics.map((t) => `<option>${t}</option>`).join('');

function render() {
  approachChips.querySelectorAll('[data-approach]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.approach === state.approach)));
  formatChips.querySelectorAll('[data-format]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.format === state.format)));
  const list = therapists.filter(
    (t) =>
      (state.approach === 'all' || t.approach === state.approach) &&
      (state.format === 'all' || t.formats.includes(state.format)) &&
      (!state.topic || t.topics.includes(state.topic)),
  );
  empty.hidden = list.length > 0;
  grid.innerHTML = list
    .map(
      (t) => `
    <article>
      <button type="button" class="group block w-full text-left" data-open="${t.id}">
        <div class="relative overflow-hidden rounded-[24px]">
          <img src="${img(t.photo, 700, 875)}" alt="${t.name}" loading="lazy" class="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span class="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-xs backdrop-blur">${t.formats.map((f) => formatName[f]).join(', ')}</span>
        </div>
        <h2 class="mt-4 text-2xl">${t.name}</h2>
        <p class="mt-1 text-sm text-violet/60">${t.approach}, ${t.years} років практики, від ${uah(t.price)}</p>
        <p class="mt-3 flex flex-wrap gap-1.5">${t.topics.map((x) => `<span class="rounded-full bg-white px-3 py-1 text-xs">${x}</span>`).join('')}</p>
      </button>
    </article>`,
    )
    .join('');
  if (!reduced) gsap.from(grid.children, { y: 24, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
}

approachChips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-approach]');
  if (b) (state.approach = b.dataset.approach), render();
});
formatChips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-format]');
  if (b) (state.format = b.dataset.format), render();
});
topicSelect.addEventListener('change', () => ((state.topic = topicSelect.value), render()));

// Profile dialog, also opened from a link like team.html#olena
function openProfile(id) {
  const t = therapists.find((x) => x.id === id);
  if (!t) return;
  dialog.querySelector('[data-body]').innerHTML = `
    <div class="grid gap-6 md:grid-cols-[220px_1fr]">
      <img src="${img(t.photo, 500, 625)}" alt="${t.name}" class="aspect-[4/5] w-full max-w-[220px] rounded-[20px] object-cover" />
      <div>
        <p class="text-sm text-violet/60">${t.approach}, ${t.years} років практики</p>
        <h2 class="mt-1 text-4xl">${t.name}</h2>
        <p class="mt-4 leading-relaxed text-violet/80">${t.bio}</p>
        <dl class="mt-6 grid gap-4 text-sm">
          <div><dt class="text-violet/55">Освіта</dt><dd class="mt-1">${t.edu}</dd></div>
          <div><dt class="text-violet/55">Формат</dt><dd class="mt-1">${t.formats.map((f) => formatName[f]).join(', ')}</dd></div>
          <div><dt class="text-violet/55">Вартість сесії</dt><dd class="mt-1">${uah(t.price)}, 50 хвилин</dd></div>
        </dl>
        <a href="./?therapist=${t.id}#booking" class="mt-8 inline-block rounded-full bg-violet px-7 py-3.5 text-white">Записатися на першу зустріч</a>
      </div>
    </div>`;
  dialog.showModal();
  history.replaceState(null, '', '#' + id);
}
grid.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]');
  if (b) openProfile(b.dataset.open);
});
dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
dialog.addEventListener('close', () => history.replaceState(null, '', location.pathname));

render();
initUI();
initMotion();
if (location.hash) openProfile(location.hash.slice(1));
