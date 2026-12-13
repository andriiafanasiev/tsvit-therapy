// Therapists, requests and formats in English and Ukrainian.
import { lang } from './lib/i18n.js';

export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

// Requests shown as cards and used by the matcher
export const topics = [
  { id: 'anxiety', name: { en: 'Anxiety & panic', uk: 'Тривога і паніка' }, text: { en: 'Racing thoughts, panic attacks, waiting for the worst.', uk: 'Думки по колу, панічні атаки, постійне очікування поганого.' }, icon: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6' },
  { id: 'relationships', name: { en: 'Relationships', uk: 'Стосунки' }, text: { en: 'Arguments on repeat, distance, deciding whether to stay.', uk: 'Сварки по колу, віддаленість, рішення залишитись чи піти.' }, icon: 'M8.5 15.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9ZM15.5 17.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z' },
  { id: 'loss', name: { en: 'Loss & grief', uk: 'Втрата і горе' }, text: { en: 'Living on after a death, a move or a life that ended.', uk: 'Життя після смерті близького, переїзду чи того, що закінчилось.' }, icon: 'M12 21c-4-3-7-6.5-7-10a7 7 0 0 1 14 0c0 3.5-3 7-7 10ZM12 7v6' },
  { id: 'burnout', name: { en: 'Burnout', uk: 'Вигорання' }, text: { en: 'Tiredness a holiday does not fix, and emptiness after work.', uk: 'Втома, яку не знімає відпустка, і порожнеча після роботи.' }, icon: 'M12 21a6 6 0 0 0 6-6c0-4-3-6-4-9-1 2-2 3-3 3 0-2-1-4-2-5 0 4-3 6-3 11a6 6 0 0 0 6 6Z' },
  { id: 'self', name: { en: 'Self-esteem', uk: 'Самооцінка' }, text: { en: 'A harsh inner critic and never feeling good enough.', uk: 'Суворий внутрішній критик і відчуття, що ви недостатньо хороші.' }, icon: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z' },
  { id: 'trauma', name: { en: 'Trauma', uk: 'Наслідки травми' }, text: { en: 'Flashbacks, numbness and sleep that never feels safe.', uk: 'Флешбеки, заціпеніння і сон, у якому немає відчуття безпеки.' }, icon: 'M4 12h4l2-5 4 10 2-5h4' },
];

export const therapists = [
  { id: 'olena', name: { en: 'Olena Kravets', uk: 'Олена Кравець' }, approach: { en: 'CBT', uk: 'КПТ' }, years: 11, price: 1400, formats: ['online', 'office'], photo: '1573497019940-1c28c88b4f3e', topics: ['anxiety', 'burnout'],
    bio: { en: 'Helps you notice the thoughts that wind anxiety up, with simple exercises between sessions.', uk: 'Допомагає помітити думки, що розкручують тривогу, і дає прості вправи між сесіями.' } },
  { id: 'iryna', name: { en: 'Iryna Hnatiuk', uk: 'Ірина Гнатюк' }, approach: { en: 'EMDR', uk: 'EMDR' }, years: 9, price: 1500, formats: ['office'], photo: '1573496359142-b8d87734a5a2', topics: ['trauma', 'loss', 'anxiety'],
    bio: { en: 'Works slowly and gently with people after hard events and losses. In the office only.', uk: 'Повільно і бережно працює з людьми після важких подій і втрат. Лише в кабінеті.' } },
  { id: 'taras', name: { en: 'Taras Savchuk', uk: 'Тарас Савчук' }, approach: { en: 'Systemic family', uk: 'Системна сімейна' }, years: 14, price: 1900, formats: ['online', 'office'], photo: '1713392899774-5f1c261c4a77', topics: ['relationships'],
    bio: { en: 'Couples and families. Helps you hear each other, even when all you can do right now is argue.', uk: 'Пари і родини. Допомагає почути одне одного, навіть коли зараз ви здатні лише сваритися.' } },
  { id: 'mariia', name: { en: 'Mariia Boiko', uk: 'Марія Бойко' }, approach: { en: 'Psychodynamic', uk: 'Психодинамічна' }, years: 6, price: 1200, formats: ['online'], photo: '1662850886700-4ec19bd30d11', topics: ['self', 'relationships'],
    bio: { en: 'Untangles patterns that repeat in relationships. Works online with Ukrainians abroad.', uk: 'Розплутує сценарії, що повторюються у стосунках. Працює онлайн з українцями за кордоном.' } },
  { id: 'viktor', name: { en: 'Viktor Lysenko', uk: 'Віктор Лисенко' }, approach: { en: 'CBT', uk: 'КПТ' }, years: 5, price: 1100, formats: ['online'], photo: '1531860494978-9326a0388ef4', topics: ['burnout', 'anxiety', 'self'],
    bio: { en: 'Moved country twice himself. Works with adapting, sleep and the fatigue of uncertainty.', uk: 'Сам двічі переїжджав. Працює з адаптацією, сном і втомою від невизначеності.' } },
];

export const formats = {
  online: { en: 'Online', uk: 'Онлайн' },
  office: { en: 'Office in Lviv', uk: 'Кабінет у Львові' },
};

export const uah = (n) => n.toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-GB').replace(/,/g, ' ') + ' ₴';
