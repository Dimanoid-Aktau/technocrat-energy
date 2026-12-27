/* ============================================================
   Admin Panel — Technocrat Energy
   Block-based CMS editor (Tilda-style)
   ============================================================ */

// ---- Default site data (extracted from index.html) ----
const DEFAULT_DATA = {
  blocks: [
    {
      id: 'nav', type: 'nav',
      data: {
        brand: 'Technocrat Energy',
        phone: '+90 552 369 47 14',
        email: 'Info@technocratenergy.com',
        links: [
          { text: 'Практический AI', href: 'ai.html' },
          { text: 'Отопление Yanartaş', href: 'heat.html' },
          { text: 'Солнечные панели', href: 'solar.html' },
          { text: 'Водоочистка и опреснение', href: 'water.html' },
          { text: 'Сотрудничество', href: '#cooperation' },
          { text: 'Контакты', href: '#contacts' }
        ]
      }
    },
    {
      id: 'hero', type: 'cover',
      data: {
        kicker: '',
        title: 'Энергия\nТехнологии\nИнтеллект',
        description: 'Реальный бизнес. Реальный опыт. Практические инновации. Внедряем работающий AI в ежедневные операции компаний, поставляем системы отопления Yanartaş и промышленные компоненты из-за рубежа.',
        descriptionMobile: 'Рабочий AI для бизнеса, системы отопления Yanartaş и промышленные компоненты из-за рубежа.',
        buttons: [
          { text: 'Обсудить пилотный проект', href: 'ai.html#pilot', style: 'primary' },
          { text: 'Системы отопления Yanartaş', href: 'heat.html', style: 'ghost' }
        ],
        bgType: 'video',
        bgImage: 'img/hero-poster.jpg',
        bgVideo: '20261129_104353_UTC_0.mp4'
      }
    },
    {
      id: 'directions', type: 'features',
      data: {
        title: 'Четыре направления, один подход — практический',
        subtitle: 'На этой странице нет обещаний на бумаге: либо это работает сегодня, либо предлагается как пилот с заранее оговорёнными рамками.',
        cards: [
          {
            image: 'img/ai-cover.webp?v=2',
            title: 'Практический AI и автоматизация',
            items: ['Многоязычный агент отвечает клиентам в WhatsApp и Messenger', 'Квалификация запросов и предварительные технические расчёты', 'Действующий кейс: Yanartaş, Турция'],
            link: 'ai.html', linkText: 'Как это работает'
          },
          {
            image: 'img/h-product.webp',
            title: 'Системы отопления Yanartaş',
            items: ['Кварцевые отопительные панели: модели 480 и 700 Вт', 'Индивидуальный расчёт отопления через нашего AI-агента', 'Продажи и поддержка в Турции под брендом Yanartaş'],
            link: 'heat.html', linkText: 'Смотреть отопление'
          },
          {
            image: 'img/solar-cover.webp',
            title: 'Солнечные панели',
            items: ['Фотоэлектрические модули и инверторы', 'Несущие конструкции, кабель, коннекторы', 'Поставка по спецификации, без монтажа'],
            link: 'solar.html', linkText: 'Солнечные поставки'
          },
          {
            image: 'img/water-cover.webp',
            title: 'Водоочистка и опреснение',
            items: ['Мембраны RO / SWRO и корпуса под них', 'Клапаны, фитинги, датчики, кальцит', 'Антискаланты и химия для очистки мембран'],
            link: 'water.html', linkText: 'Поставки для водоочистки'
          }
        ]
      }
    },
    {
      id: 'slat-ai', type: 'slat',
      data: {
        kicker: 'Практический AI',
        titleA: 'AI-агент\nв реальном бизнесе',
        titleB: 'Практический AI\nи автоматизация бизнеса',
        link: 'ai.html', linkText: 'Как это работает',
        bgImage: 'img/ai-cover.webp',
        bgImage2: 'img/ai-hero.webp'
      }
    },
    {
      id: 'desc-ai', type: 'text',
      data: {
        text: 'Многоязычный агент отвечает клиентам в WhatsApp и Messenger, квалифицирует запрос, готовит предварительный технический расчёт и передаёт разговор сотруднику, когда нужен человек. Действующий кейс — Yanartaş в Турции.'
      }
    },
    {
      id: 'slat-heat', type: 'slat',
      data: {
        kicker: 'Yanartaş',
        titleA: 'Системы отопления\nYanartaş',
        titleB: '480 и 700 Вт\nкварцевые панели',
        link: 'heat.html', linkText: 'Смотреть отопление',
        bgImage: 'img/heat-hero-1.jpg',
        bgImage2: 'img/heat-hero-2.jpg'
      }
    },
    {
      id: 'desc-heat', type: 'text',
      data: {
        text: 'Кварцевые отопительные панели Yanartaş в двух моделях — 480 и 700 Вт. Продажи и поддержка в Турции. Любой запрос начинается с индивидуального расчёта отопления, который делает наш AI-агент, затем подключается человек. Цены и характеристики подтверждаем по запросу.'
      }
    },
    {
      id: 'slat-solar', type: 'slat',
      data: {
        kicker: 'Международные промышленные поставки',
        titleA: 'Солнечные модули\nи комплектующие',
        titleB: 'Поставка\nпо запросу',
        link: 'solar.html', linkText: 'Солнечные поставки',
        bgImage: 'img/solar-hero-1.jpg',
        bgImage2: 'img/solar-hero-2.jpg'
      }
    },
    {
      id: 'desc-solar', type: 'text',
      data: {
        text: 'Фотоэлектрические модули, инверторы, несущие конструкции, кабель и коннекторы — поставка по спецификации. Количество, сроки и цену подтверждаем по каждому запросу.'
      }
    },
    {
      id: 'slat-water', type: 'slat',
      data: {
        kicker: 'Международные промышленные поставки',
        titleA: 'Водоочистка\nи опреснение',
        titleB: 'Компоненты\nи расходные материалы',
        link: 'water.html', linkText: 'Поставки для водоочистки',
        bgImage: 'img/water-hero-1.jpg',
        bgImage2: 'img/water-hero-2.jpg'
      }
    },
    {
      id: 'desc-water', type: 'text',
      data: {
        text: 'Компоненты RO и SWRO: мембраны, пермеатные шланги, клапаны и фитинги, датчики, кальцит, антискаланты и химия для очистки мембран. Только поставка компонентов, без строительства.'
      }
    },
    {
      id: 'cooperation', type: 'partners',
      data: {
        title: 'Институциональное сотрудничество',
        subtitle: 'Ищем партнёров по двум направлениям — с понятными рамками для обеих сторон.',
        items: [
          { name: 'США', desc: 'Проверка спроса на Practical AI и пилотные партнёрства с малым и средним бизнесом: оговорённые рамки пилота, измеримый результат, никаких обязательств за его пределами.' },
          { name: 'Турция', desc: 'Цифровизация KOBİ, международное сотрудничество и экспорт: внедрение AI, системы отопления Yanartaş и поставки промышленных компонентов.' }
        ]
      }
    },
    {
      id: 'coop-note', type: 'text',
      data: {
        text: 'Technocrat Energy LLC (США) и Yeni Turan Ltd. (Турция) — самостоятельные юридические лица. Yanartaş — бренд систем отопления, который продаётся и поддерживается в Турции.'
      }
    },
    {
      id: 'contacts', type: 'contacts',
      data: {
        title: 'Расскажите о задаче — вернёмся с рамками работ',
        subtitle: 'Пилотный проект, расчёт отопления или запрос на компоненты — пишите любым удобным способом.',
        offices: [
          { label: 'ТУРЦИЯ', address: 'Altınkum Mah., 459 Sk., Varol 6, кв. 9, внутр. дверь 5\nКоньяалты / Анталья, Турция' },
          { label: 'США', address: '3400 Cottage Way, STE G2 #32814\nСакраменто, Калифорния 95825, США' }
        ],
        phone: '+90 552 369 47 14',
        email: 'Info@technocratenergy.com',
        formFields: ['ВАШЕ ИМЯ', 'ТЕЛЕФОН ИЛИ E-MAIL', 'НАПРАВЛЕНИЕ', 'ЗАДАЧА'],
        buttonText: 'Отправить заявку'
      }
    },
    {
      id: 'footer', type: 'footer',
      data: {
        brand: 'Technocrat Energy',
        description: 'Энергия. Технологии. Интеллект. Практический AI и автоматизация бизнеса, системы отопления Yanartaş и международные промышленные поставки.',
        copyright: '© 2026 TECHNOCRAT ENERGY LLC. Все права защищены.',
        location: 'Анталья, Турция · Сакраменто, США'
      }
    }
  ]
};

// ---- Block type metadata ----
const BLOCK_TYPES = {
  nav:      { label: 'Навигация',     icon: 'menu',    code: 'NV' },
  cover:    { label: 'Обложка',       icon: 'image',   code: 'CR' },
  features: { label: 'Преимущества',  icon: 'grid',    code: 'FT' },
  slat:     { label: 'Секция с фото', icon: 'layers',  code: 'SL' },
  text:     { label: 'Текстовый блок',icon: 'text',    code: 'TX' },
  partners: { label: 'Сотрудничество', icon: 'users',  code: 'PT' },
  contacts: { label: 'Контакты',      icon: 'mail',    code: 'CT' },
  footer:   { label: 'Подвал',        icon: 'footer',  code: 'FO' },
  heading:  { label: 'Заголовок',     icon: 'heading', code: 'HD' },
  image:    { label: 'Изображение',   icon: 'image',   code: 'IM' },
  gallery:  { label: 'Галерея',       icon: 'gallery', code: 'GL' },
  divider:  { label: 'Разделитель',   icon: 'minus',   code: 'DV' },
  button:   { label: 'Кнопка',        icon: 'click',   code: 'BN' },
  columns:  { label: 'Колонки',       icon: 'columns', code: 'CL' },
  form:     { label: 'Форма',         icon: 'form',    code: 'FM' }
};

const LIBRARY_BLOCKS = [
  { type: 'cover',    desc: 'Заголовок, подзаголовок, фон' },
  { type: 'heading',  desc: 'Заголовок с описанием' },
  { type: 'text',     desc: 'Текстовый параграф' },
  { type: 'features', desc: 'Карточки с преимуществами' },
  { type: 'slat',     desc: 'Полноэкранная секция с фото' },
  { type: 'image',    desc: 'Одно изображение' },
  { type: 'gallery',  desc: 'Сетка изображений' },
  { type: 'partners', desc: 'Карточки направлений' },
  { type: 'contacts', desc: 'Форма и контактная информация' },
  { type: 'columns',  desc: 'Многоколоночный макет' },
  { type: 'button',   desc: 'Кнопка-призыв к действию' },
  { type: 'divider',  desc: 'Горизонтальная линия-разделитель' },
  { type: 'form',     desc: 'Пользовательская форма' },
  { type: 'footer',   desc: 'Подвал страницы' }
];

// ---- SVG icons ----
function icon(name, size) {
  size = size || 18;
  const icons = {
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    layers: '<path d="m12 2 10 6.5v7L12 22 2 15.5v-7z"/><path d="M12 22v-7"/><path d="m22 9.5-10 6.5L2 9.5"/>',
    text: '<path d="M17 6H3M21 12H3M17 18H3"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
    footer: '<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M2 14h20"/>',
    heading: '<path d="M4 12h16M4 18V6M20 18V6"/>',
    gallery: '<rect x="2" y="2" width="9" height="9" rx="1"/><rect x="13" y="2" width="9" height="9" rx="1"/><rect x="2" y="13" width="9" height="9" rx="1"/><rect x="13" y="13" width="9" height="9" rx="1"/>',
    minus: '<path d="M5 12h14"/>',
    click: '<rect x="6" y="4" width="12" height="16" rx="6"/><path d="M12 8v4"/>',
    columns: '<rect x="3" y="3" width="7" height="18"/><rect x="14" y="3" width="7" height="18"/>',
    form: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h4M7 12h10M7 17h7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    grip: '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    link: '<path d="M15 7h3a5 5 0 0 1 0 10h-3M9 17H6A5 5 0 0 1 6 7h3M8 12h8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    arrow: '<path d="m9 18 6-6-6-6"/>'
  };
  const d = icons[name] || '';
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}

// ---- State ----
const LANGS = ['ru', 'en', 'tr'];
let allData = null;       // { ru: {blocks}, en: {blocks}, tr: {blocks} }
let currentLang = 'ru';
let siteData = null;      // срез allData для текущего языка
let selectedBlockId = null;
let insertAfterIdx = -1;

// ---- Auth (client-side with SHA-256, PHP fallback) ----
const DEFAULT_CREDS = { login: 'tce', hash: '224d9e1b656ae4d78bf4500652e2ff5bafd6f07a99da6d0d359ae335c6addb0b' };

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function getCreds() {
  try { return JSON.parse(localStorage.getItem('tce_creds')) || DEFAULT_CREDS; }
  catch { return DEFAULT_CREDS; }
}

function checkAuth() {
  return sessionStorage.getItem('tce_auth') === '1';
}

function showApp() {
  document.getElementById('loginScreen').hidden = true;
  document.getElementById('topbar').hidden = false;
  document.getElementById('mainLayout').hidden = false;
  document.getElementById('bottomBar').hidden = false;
}

function showLogin() {
  document.getElementById('loginScreen').hidden = false;
  document.getElementById('topbar').hidden = true;
  document.getElementById('mainLayout').hidden = true;
  document.getElementById('bottomBar').hidden = true;
}

function bindAuth() {
  const form = document.getElementById('loginForm');
  const errEl = document.getElementById('loginError');

  form.onsubmit = async (e) => {
    e.preventDefault();
    errEl.hidden = true;
    const login = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value;
    const creds = getCreds();
    const hash = await sha256(pass);

    if (login === creds.login && hash === creds.hash) {
      sessionStorage.setItem('tce_auth', '1');
      showApp();
      await initApp();
    } else {
      errEl.textContent = 'Неверный логин или пароль';
      errEl.hidden = false;
    }
  };
}

function bindSettings() {
  const modal = document.getElementById('settingsModal');
  const form = document.getElementById('settingsForm');
  const errEl = document.getElementById('settingsError');
  const okEl = document.getElementById('settingsOk');

  document.getElementById('btnSettings').onclick = () => {
    modal.hidden = false;
    errEl.hidden = true;
    okEl.hidden = true;
    form.reset();
    fillPublishForm();
  };
  document.getElementById('settingsClose').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  document.querySelectorAll('.mtab').forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll('.mtab').forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.modal-card form').forEach(f => {
        f.hidden = f.dataset.tab !== tab.dataset.tab;
      });
    };
  });

  form.onsubmit = async (e) => {
    e.preventDefault();
    errEl.hidden = true;
    okEl.hidden = true;

    const oldPass = document.getElementById('setOldPass').value;
    const newLogin = document.getElementById('setNewLogin').value.trim();
    const newPass = document.getElementById('setNewPass').value;
    const newPass2 = document.getElementById('setNewPass2').value;

    if (newPass !== newPass2) {
      errEl.textContent = 'Пароли не совпадают';
      errEl.hidden = false;
      return;
    }

    const creds = getCreds();
    const oldHash = await sha256(oldPass);
    if (oldHash !== creds.hash) {
      errEl.textContent = 'Неверный текущий пароль';
      errEl.hidden = false;
      return;
    }

    if (newLogin.length < 2) { errEl.textContent = 'Логин минимум 2 символа'; errEl.hidden = false; return; }
    if (newPass.length < 4) { errEl.textContent = 'Пароль минимум 4 символа'; errEl.hidden = false; return; }

    const newHash = await sha256(newPass);
    localStorage.setItem('tce_creds', JSON.stringify({ login: newLogin, hash: newHash }));
    okEl.hidden = false;
    form.reset();
  };
}

function fillPublishForm() {
  const cfg = getPublishCfg();
  document.getElementById('pubRepo').value = cfg.repo || '';
  document.getElementById('pubBranch').value = cfg.branch || 'main';
  document.getElementById('pubToken').value = cfg.token || '';
  document.getElementById('publishError').hidden = true;
  document.getElementById('publishOk').hidden = true;
}

function bindPublish() {
  const form = document.getElementById('publishForm');
  const errEl = document.getElementById('publishError');
  const okEl = document.getElementById('publishOk');

  function read() {
    return {
      repo: document.getElementById('pubRepo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, ''),
      branch: document.getElementById('pubBranch').value.trim() || 'main',
      token: document.getElementById('pubToken').value.trim()
    };
  }

  function show(ok, text) {
    errEl.hidden = ok; okEl.hidden = !ok;
    (ok ? okEl : errEl).textContent = text;
  }

  form.onsubmit = (e) => {
    e.preventDefault();
    const cfg = read();
    if (!/^[\w.-]+\/[\w.-]+$/.test(cfg.repo)) return show(false, 'Репозиторий в виде владелец/название');
    if (!cfg.token) return show(false, 'Укажите токен');
    localStorage.setItem(PUB_KEY, JSON.stringify(cfg));
    show(true, 'Сохранено! Теперь «Сохранить» публикует правки на сайт.');
  };

  document.getElementById('publishTest').onclick = async () => {
    const cfg = read();
    if (!cfg.repo || !cfg.token) return show(false, 'Заполните репозиторий и токен');
    show(false, 'Проверяем…');
    errEl.hidden = false;
    try {
      const res = await fetch(`https://api.github.com/repos/${cfg.repo}/branches/${encodeURIComponent(cfg.branch)}`,
        { headers: ghHeaders(cfg) });
      if (!res.ok) return show(false, 'Не прошло: ' + await ghError(res));
      show(true, 'Доступ есть — можно публиковать.');
    } catch {
      show(false, 'Нет связи с GitHub');
    }
  };
}

function bindLogout() {
  document.getElementById('btnLogout').onclick = () => {
    sessionStorage.removeItem('tce_auth');
    showLogin();
  };
}

// ---- Init ----
async function initApp() {
  await loadData();
  renderBlockList();
  renderCanvas();
  renderLibrary();
  bindTopbar();
  bindBottombar();
  bindPanelNav();
  bindSettings();
  bindLogout();
  bindLangSwitch();
  bindPublish();
}

async function init() {
  bindAuth();
  if (checkAuth()) {
    showApp();
    await initApp();
  } else {
    showLogin();
  }
}

function defaults() {
  return JSON.parse(JSON.stringify({
    ru: DEFAULT_DATA,
    en: (window.DEFAULT_I18N || {}).en || DEFAULT_DATA,
    tr: (window.DEFAULT_I18N || {}).tr || DEFAULT_DATA
  }));
}

async function loadData() {
  allData = null;
  try {
    const res = await fetch('site-data.json?t=' + Date.now());
    if (res.ok) allData = await res.json();
  } catch {}
  if (!allData) {
    try {
      const saved = localStorage.getItem('te_admin_data_v2');
      if (saved) allData = JSON.parse(saved);
    } catch {}
  }
  if (!allData) allData = defaults();
  // язык, которого нет в сохранённых данных, берём из дефолтов
  const fallback = defaults();
  LANGS.forEach(l => { if (!allData[l] || !allData[l].blocks) allData[l] = fallback[l]; });
  siteData = allData[currentLang];
}

function setLang(lang) {
  if (!LANGS.includes(lang) || lang === currentLang) return;
  currentLang = lang;
  siteData = allData[lang];
  selectedBlockId = null;
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang));
  showBlockList();
  renderBlockList();
  renderCanvas();
}

// Набор и порядок блоков общий для всех языков, тексты — свои.
function syncStructure() {
  LANGS.filter(l => l !== currentLang).forEach(lang => {
    const have = new Map(allData[lang].blocks.map(b => [b.id, b]));
    allData[lang].blocks = siteData.blocks.map(b =>
      have.get(b.id) || JSON.parse(JSON.stringify(b)));
  });
}

function bindLangSwitch() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.onclick = () => setLang(btn.dataset.lang);
  });
}

// ---- Публикация на сайт через GitHub ----
const PUB_KEY = 'te_publish_cfg';
const PUB_FILE = 'site-data.json';

function getPublishCfg() {
  try { return JSON.parse(localStorage.getItem(PUB_KEY)) || {}; }
  catch { return {}; }
}

function b64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin);
}

async function ghError(res) {
  let detail = res.statusText;
  try { const j = await res.json(); if (j.message) detail = j.message; } catch {}
  if (res.status === 401) return 'токен недействителен';
  if (res.status === 403) return 'нет прав (нужно Contents: Read and write)';
  if (res.status === 404) return 'репозиторий или ветка не найдены';
  return detail;
}

function ghUrl(cfg) {
  return `https://api.github.com/repos/${cfg.repo}/contents/${PUB_FILE}`;
}

function ghHeaders(cfg) {
  return {
    Authorization: 'Bearer ' + cfg.token,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
}

async function publishToGitHub(json, cfg) {
  const branch = cfg.branch || 'main';
  const headers = ghHeaders(cfg);

  // sha нужен, чтобы перезаписать существующий файл; при первой публикации его нет
  let sha;
  const cur = await fetch(ghUrl(cfg) + '?ref=' + encodeURIComponent(branch), { headers });
  if (cur.ok) sha = (await cur.json()).sha;
  else if (cur.status !== 404) throw new Error(await ghError(cur));

  const body = { message: 'Обновление контента из админки', content: b64(json), branch };
  if (sha) body.sha = sha;

  const res = await fetch(ghUrl(cfg), { method: 'PUT', headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(await ghError(res));
}

async function saveData() {
  localStorage.setItem('te_admin_data_v2', JSON.stringify(allData));
  const json = JSON.stringify(allData, null, 2);
  const cfg = getPublishCfg();

  if (cfg.repo && cfg.token) {
    toast('Публикуем на сайт…');
    try {
      await publishToGitHub(json, cfg);
      toast('Опубликовано ✓ Сайт обновится за 1–2 минуты');
    } catch (e) {
      toast('Не опубликовано: ' + e.message);
    }
    return;
  }

  try {
    const res = await fetch('save.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: json
    });
    toast(res.ok ? 'Сохранено на сервер ✓' : 'Сохранено локально (публикация не настроена)');
  } catch {
    toast('Сохранено локально (публикация не настроена)');
  }
}

// ---- Toast ----
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.hidden = true, 2500);
}

// ---- Top bar ----
function bindTopbar() {
  document.getElementById('btnSave').onclick = saveData;
  document.getElementById('btnPublish').onclick = () => {
    saveData();
    toast('Сохранено и закрыто');
  };
  document.getElementById('btnPreview').onclick = () => {
    window.open('index.html', '_blank');
  };
}

// ---- Bottom bar ----
function bindBottombar() {
  document.querySelectorAll('.btab').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.btab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.cblock').forEach(block => {
        if (filter === 'all') block.style.display = '';
        else block.style.display = block.dataset.type === filter ? '' : 'none';
      });
    };
  });
}

// ---- Panel navigation ----
function bindPanelNav() {
  document.getElementById('btnOpenLib').onclick = showLibrary;
  document.getElementById('libClose').onclick = showBlockList;
  document.getElementById('editorBack').onclick = () => {
    selectedBlockId = null;
    showBlockList();
    renderCanvas();
  };
}

function showBlockList() {
  document.getElementById('viewBlocks').hidden = false;
  document.getElementById('viewEditor').hidden = true;
  document.getElementById('viewLibrary').hidden = true;
}

function showEditor() {
  document.getElementById('viewBlocks').hidden = true;
  document.getElementById('viewEditor').hidden = false;
  document.getElementById('viewLibrary').hidden = true;
}

function showLibrary() {
  document.getElementById('viewBlocks').hidden = true;
  document.getElementById('viewEditor').hidden = true;
  document.getElementById('viewLibrary').hidden = false;
}

// ---- Render block list (left panel) ----
function renderBlockList() {
  const container = document.getElementById('blockListPanel');
  container.innerHTML = '';

  siteData.blocks.forEach((block, idx) => {
    const meta = BLOCK_TYPES[block.type] || { label: block.type, icon: 'grid', code: '??' };
    const num = String(idx + 1).padStart(2, '0');

    const el = document.createElement('div');
    el.className = 'block-item' + (block.id === selectedBlockId ? ' active' : '');
    el.draggable = true;
    el.dataset.idx = idx;

    el.innerHTML = `
      <div class="drag-handle">${icon('grip', 14)}</div>
      <div class="block-item-icon">${icon(meta.icon, 18)}</div>
      <div class="block-item-info">
        <div class="block-item-type">${meta.code}${num}</div>
        <div class="block-item-name">${meta.label}: ${getBlockPreviewText(block)}</div>
      </div>
      <div class="block-item-actions">
        <button class="block-item-btn" data-action="up" title="Вверх">${icon('up', 14)}</button>
        <button class="block-item-btn" data-action="down" title="Вниз">${icon('down', 14)}</button>
        <button class="block-item-btn" data-action="copy" title="Копировать">${icon('copy', 14)}</button>
        <button class="block-item-btn block-item-btn--danger" data-action="delete" title="Удалить">${icon('trash', 14)}</button>
      </div>
    `;

    el.addEventListener('click', e => {
      const action = e.target.closest('[data-action]');
      if (action) {
        e.stopPropagation();
        handleBlockAction(idx, action.dataset.action);
        return;
      }
      openEditor(block.id);
    });

    // Drag and drop
    el.addEventListener('dragstart', e => {
      el.classList.add('dragging');
      e.dataTransfer.setData('text/plain', idx);
    });
    el.addEventListener('dragend', () => el.classList.remove('dragging'));
    el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('drag-over'); });
    el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
    el.addEventListener('drop', e => {
      e.preventDefault();
      el.classList.remove('drag-over');
      const fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
      if (fromIdx !== idx) moveBlock(fromIdx, idx);
    });

    container.appendChild(el);
  });
}

function getBlockPreviewText(block) {
  const d = block.data;
  switch (block.type) {
    case 'cover':    return (d.title || '').split('\n')[0];
    case 'features': return d.title || '';
    case 'slat':     return (d.titleA || '').split('\n')[0];
    case 'text':     return (d.text || '').substring(0, 40) + '…';
    case 'partners': return d.title || '';
    case 'contacts': return d.title || '';
    case 'footer':   return d.brand || '';
    case 'nav':      return d.brand || '';
    case 'heading':  return d.title || '';
    case 'image':    return d.alt || 'Изображение';
    case 'gallery':  return (d.images || []).length + ' фото';
    case 'divider':  return 'Линия';
    case 'button':   return d.text || 'Кнопка';
    case 'columns':  return (d.cols || []).length + ' колонок';
    default:         return '';
  }
}

// ---- Block actions ----
function handleBlockAction(idx, action) {
  switch (action) {
    case 'up':
      if (idx > 0) moveBlock(idx, idx - 1);
      break;
    case 'down':
      if (idx < siteData.blocks.length - 1) moveBlock(idx, idx + 1);
      break;
    case 'copy':
      const copy = JSON.parse(JSON.stringify(siteData.blocks[idx]));
      copy.id = copy.type + '-' + Date.now();
      siteData.blocks.splice(idx + 1, 0, copy);
      syncStructure();
      renderBlockList();
      renderCanvas();
      break;
    case 'delete':
      if (confirm('Удалить этот блок? Он удалится во всех языковых версиях.')) {
        if (siteData.blocks[idx].id === selectedBlockId) {
          selectedBlockId = null;
          showBlockList();
        }
        siteData.blocks.splice(idx, 1);
        syncStructure();
        renderBlockList();
        renderCanvas();
      }
      break;
  }
}

function moveBlock(fromIdx, toIdx) {
  const [block] = siteData.blocks.splice(fromIdx, 1);
  siteData.blocks.splice(toIdx, 0, block);
  syncStructure();
  renderBlockList();
  renderCanvas();
}

// ---- Render canvas (preview) ----
function renderCanvas() {
  const container = document.getElementById('canvasInner');
  container.innerHTML = '';

  siteData.blocks.forEach((block, idx) => {
    // Add-between button
    if (idx > 0) {
      const between = document.createElement('div');
      between.className = 'add-between';
      between.innerHTML = `
        <div class="add-between-line"></div>
        <button class="add-between-btn" title="Добавить блок">${icon('plus', 14)}</button>
      `;
      between.querySelector('button').onclick = () => {
        insertAfterIdx = idx - 1;
        showLibrary();
      };
      container.appendChild(between);
    }

    const el = document.createElement('div');
    el.className = 'cblock' + (block.id === selectedBlockId ? ' active' : '');
    el.dataset.type = block.type;
    el.dataset.id = block.id;

    const preview = renderBlockPreview(block);
    const meta = BLOCK_TYPES[block.type] || { label: block.type, code: '??' };
    const num = String(idx + 1).padStart(2, '0');

    el.innerHTML = `
      <div class="cblock-preview">${preview}</div>
      <div class="cblock-infobar">
        <span class="cblock-infobar-label">${meta.code}${num}. ${meta.label}: ${getBlockPreviewText(block)}</span>
        <div class="cblock-infobar-actions">
          <a href="#" class="cblock-show">${icon('eye', 12)} Показать блок</a>
          <a href="#" class="cblock-edit">${icon('edit', 12)} Редактировать</a>
        </div>
      </div>
    `;

    el.querySelector('.cblock-edit').onclick = e => { e.preventDefault(); openEditor(block.id); };
    el.querySelector('.cblock-show').onclick = e => { e.preventDefault(); openEditor(block.id); };
    el.querySelector('.cblock-preview').onclick = () => openEditor(block.id);

    container.appendChild(el);
  });

  // Final add button
  const addBtn = document.createElement('div');
  addBtn.className = 'add-between';
  addBtn.style.height = '48px';
  addBtn.innerHTML = `
    <button class="add-between-btn" style="opacity:1;transform:scale(1)" title="Добавить блок">${icon('plus', 14)}</button>
  `;
  addBtn.querySelector('button').onclick = () => {
    insertAfterIdx = siteData.blocks.length - 1;
    showLibrary();
  };
  container.appendChild(addBtn);
}

function renderBlockPreview(block) {
  const d = block.data;
  switch (block.type) {
    case 'nav':
      return `<div class="cblock-preview--footer" style="padding:14px 30px;background:#1a2030">
        <strong>${esc(d.brand)}</strong>
        <span style="float:right;font-size:12px">${d.links.map(l => esc(l.text)).join(' · ')}</span>
      </div>`;

    case 'cover':
      return `<div class="cblock-preview--cover" style="background-image:url('${esc(d.bgImage)}')">
        <div>
          <h2>${esc(d.title).replace(/\n/g, '<br>')}</h2>
          <p>${esc(d.description)}</p>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center">
            ${(d.buttons || []).map(b => `<span style="padding:8px 18px;border-radius:4px;font-size:12px;font-weight:600;${b.style === 'primary' ? 'background:#f0a92c;color:#1a1204' : 'border:1px solid rgba(255,255,255,.5);color:#fff'}">${esc(b.text)}</span>`).join('')}
          </div>
        </div>
      </div>`;

    case 'features':
      return `<div class="cblock-preview--section">
        <h2>${esc(d.title)}</h2>
        <p>${esc(d.subtitle)}</p>
      </div>
      <div class="cblock-preview--cards">
        ${(d.cards || []).map(c => `
          <div class="cblock-card">
            ${c.image ? `<img src="${esc(c.image)}" alt="" onerror="this.style.background='#ddd';this.style.height='100px'">` : '<div style="height:100px;background:#ddd"></div>'}
            <div class="cblock-card-body">
              <h4>${esc(c.title)}</h4>
              <ul>${(c.items || []).map(i => `<li>✓ ${esc(i)}</li>`).join('')}</ul>
            </div>
          </div>
        `).join('')}
      </div>`;

    case 'slat':
      return `<div class="cblock-preview--slat" style="background-image:url('${esc(d.bgImage)}')">
        <div>
          <div class="kicker">${esc(d.kicker)}</div>
          <h2>${esc(d.titleA).replace(/\n/g, '<br>')}</h2>
        </div>
      </div>`;

    case 'text':
      return `<div class="cblock-preview--text"><p>${esc(d.text)}</p></div>`;

    case 'partners':
      return `<div class="cblock-preview--partners">
        <div class="cblock-preview--section" style="padding:0 0 8px">
          <h2>${esc(d.title)}</h2>
          <p>${esc(d.subtitle)}</p>
        </div>
        <div class="partner-grid">
          ${(d.items || []).map(p => `<div class="partner-card"><strong>${esc(p.name)}</strong><small>${esc(p.desc)}</small></div>`).join('')}
        </div>
      </div>`;

    case 'contacts':
      return `<div class="cblock-preview--contacts">
        <div class="contacts-info">
          ${(d.offices || []).map(o => `<div><h4>${esc(o.label)}</h4><address>${esc(o.address).replace(/\n/g, '<br>')}</address></div>`).join('')}
          <div style="margin-top:8px;font-size:12px;color:#6b6b6b">${esc(d.phone)} · ${esc(d.email)}</div>
        </div>
        <div class="contacts-form-preview">
          ${(d.formFields || []).map(f => `<div class="mock-field" title="${esc(f)}"></div>`).join('')}
          <div class="mock-btn">${esc(d.buttonText)}</div>
        </div>
      </div>`;

    case 'footer':
      return `<div class="cblock-preview--footer">
        <strong>${esc(d.brand)}</strong>
        <p style="margin-top:4px;font-size:12px">${esc(d.description)}</p>
        <div style="margin-top:8px;font-size:11px;opacity:.6">${esc(d.copyright)}</div>
      </div>`;

    case 'heading':
      return `<div class="cblock-preview--section"><h2>${esc(d.title || 'Заголовок')}</h2><p>${esc(d.subtitle || '')}</p></div>`;

    case 'image':
      return d.src ? `<div style="padding:20px;text-align:center"><img src="${esc(d.src)}" alt="${esc(d.alt || '')}" style="max-height:200px;border-radius:6px"></div>`
        : '<div style="padding:40px;text-align:center;color:#999">Загрузите изображение</div>';

    case 'divider':
      return '<div style="padding:20px 30px"><hr style="border:none;border-top:1px solid #e0ddd8"></div>';

    case 'button':
      return `<div style="padding:24px;text-align:center"><span style="display:inline-block;padding:12px 28px;background:#ff6550;color:#fff;border-radius:4px;font-weight:600;font-size:14px">${esc(d.text || 'Кнопка')}</span></div>`;

    case 'gallery':
      return `<div style="padding:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        ${(d.images || []).slice(0, 6).map(src => `<div style="height:80px;background:#ddd;border-radius:4px;overflow:hidden"><img src="${esc(src)}" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()"></div>`).join('')}
        ${(d.images || []).length === 0 ? '<div style="grid-column:1/-1;padding:20px;text-align:center;color:#999">Добавьте изображения</div>' : ''}
      </div>`;

    case 'columns':
      return `<div style="padding:20px;display:grid;grid-template-columns:repeat(${Math.min((d.cols||[]).length||2, 4)},1fr);gap:12px">
        ${(d.cols || [{text:'Колонка 1'},{text:'Колонка 2'}]).map(c => `<div style="padding:14px;background:#f5f5f0;border-radius:6px;font-size:13px">${esc(c.text || '')}</div>`).join('')}
      </div>`;

    case 'form':
      return `<div style="padding:24px 30px;max-width:400px;margin:0 auto">
        ${(d.fields || ['Имя', 'Email', 'Сообщение']).map(f => `<div class="mock-field" title="${esc(f)}" style="background:#fff;border:1px solid #e0ddd8;border-radius:4px;height:36px;margin-bottom:8px"></div>`).join('')}
        <div class="mock-btn" style="background:#ff6550;color:#fff;border:none;padding:8px 20px;border-radius:4px;font-size:12px;font-weight:600">${esc(d.buttonText || 'Отправить')}</div>
      </div>`;

    default:
      return `<div style="padding:30px;text-align:center;color:#999">${block.type}</div>`;
  }
}

function esc(s) {
  if (!s) return '';
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---- Open editor for a block ----
function openEditor(blockId) {
  const block = siteData.blocks.find(b => b.id === blockId);
  if (!block) return;

  selectedBlockId = blockId;
  const meta = BLOCK_TYPES[block.type] || { label: block.type };
  document.getElementById('editorTitle').textContent = meta.label;

  const container = document.getElementById('editorFields');
  container.innerHTML = '';

  const fields = getEditorFields(block);
  fields.forEach(field => container.appendChild(field));

  showEditor();
  renderBlockList();
  renderCanvas();
}

function getEditorFields(block) {
  const d = block.data;
  const fields = [];

  switch (block.type) {
    case 'cover':
      fields.push(fieldText('НАДЗАГОЛОВОК', d.kicker, v => d.kicker = v));
      fields.push(fieldTextarea('ЗАГОЛОВОК', d.title, v => { d.title = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ', d.description, v => { d.description = v; renderCanvas(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ (МОБИЛЬНОЕ)', d.descriptionMobile || '', v => d.descriptionMobile = v));
      fields.push(fieldCollapse('КНОПКИ', () => fieldButtonList(d.buttons, updated => { d.buttons = updated; renderCanvas(); })));
      fields.push(fieldImage('ФОНОВОЕ ИЗОБРАЖЕНИЕ', d.bgImage, v => { d.bgImage = v; renderCanvas(); }));
      break;

    case 'features':
      fields.push(fieldText('ЗАГОЛОВОК СЕКЦИИ', d.title, v => { d.title = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ', d.subtitle, v => { d.subtitle = v; renderCanvas(); }));
      (d.cards || []).forEach((card, ci) => {
        fields.push(fieldCollapse(`КАРТОЧКА ${ci + 1}: ${card.title}`, () => {
          const frag = document.createDocumentFragment();
          frag.appendChild(fieldText('Заголовок', card.title, v => { card.title = v; renderCanvas(); renderBlockList(); }));
          frag.appendChild(fieldImage('Изображение', card.image, v => { card.image = v; renderCanvas(); }));
          frag.appendChild(fieldListEditor('Пункты', card.items, updated => { card.items = updated; renderCanvas(); }));
          frag.appendChild(fieldText('Ссылка', card.link, v => card.link = v));
          frag.appendChild(fieldText('Текст ссылки', card.linkText, v => card.linkText = v));
          return frag;
        }));
      });
      break;

    case 'slat':
      fields.push(fieldText('НАДЗАГОЛОВОК', d.kicker, v => { d.kicker = v; renderCanvas(); }));
      fields.push(fieldTextarea('ЗАГОЛОВОК (основной)', d.titleA, v => { d.titleA = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ЗАГОЛОВОК (альтернативный)', d.titleB, v => { d.titleB = v; renderCanvas(); }));
      fields.push(fieldText('ССЫЛКА', d.link, v => d.link = v));
      fields.push(fieldText('ТЕКСТ ССЫЛКИ', d.linkText, v => d.linkText = v));
      fields.push(fieldImage('ФОНОВОЕ ИЗОБРАЖЕНИЕ 1', d.bgImage, v => { d.bgImage = v; renderCanvas(); }));
      fields.push(fieldImage('ФОНОВОЕ ИЗОБРАЖЕНИЕ 2', d.bgImage2, v => { d.bgImage2 = v; }));
      break;

    case 'text':
      fields.push(fieldTextarea('ТЕКСТ', d.text, v => { d.text = v; renderCanvas(); renderBlockList(); }));
      break;

    case 'partners':
      fields.push(fieldText('ЗАГОЛОВОК', d.title, v => { d.title = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ', d.subtitle, v => { d.subtitle = v; renderCanvas(); }));
      (d.items || []).forEach((item, pi) => {
        fields.push(fieldCollapse(`ПАРТНЁР ${pi + 1}: ${item.name}`, () => {
          const frag = document.createDocumentFragment();
          frag.appendChild(fieldText('Название', item.name, v => { item.name = v; renderCanvas(); renderBlockList(); }));
          frag.appendChild(fieldText('Описание', item.desc, v => { item.desc = v; renderCanvas(); }));
          return frag;
        }));
      });
      fields.push(fieldAddItemBtn('Добавить партнёра', () => {
        d.items.push({ name: 'Новый партнёр', desc: 'Описание' });
        openEditor(block.id);
      }));
      break;

    case 'contacts':
      fields.push(fieldText('ЗАГОЛОВОК', d.title, v => { d.title = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ', d.subtitle, v => { d.subtitle = v; renderCanvas(); }));
      fields.push(fieldText('ТЕЛЕФОН', d.phone, v => { d.phone = v; renderCanvas(); }));
      fields.push(fieldText('EMAIL', d.email, v => { d.email = v; renderCanvas(); }));
      (d.offices || []).forEach((office, oi) => {
        fields.push(fieldCollapse(`ОФИС ${oi + 1}: ${office.label}`, () => {
          const frag = document.createDocumentFragment();
          frag.appendChild(fieldText('Метка', office.label, v => { office.label = v; renderCanvas(); }));
          frag.appendChild(fieldTextarea('Адрес', office.address, v => { office.address = v; renderCanvas(); }));
          return frag;
        }));
      });
      fields.push(fieldText('ТЕКСТ КНОПКИ', d.buttonText, v => { d.buttonText = v; renderCanvas(); }));
      break;

    case 'nav':
      fields.push(fieldText('БРЕНД', d.brand, v => { d.brand = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldText('ТЕЛЕФОН', d.phone, v => { d.phone = v; renderCanvas(); }));
      fields.push(fieldText('E-MAIL', d.email || '', v => d.email = v));
      fields.push(fieldCollapse('ССЫЛКИ МЕНЮ', () => {
        return fieldNavLinks(d.links, updated => { d.links = updated; renderCanvas(); });
      }));
      break;

    case 'footer':
      fields.push(fieldText('БРЕНД', d.brand, v => { d.brand = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ', d.description, v => { d.description = v; renderCanvas(); }));
      fields.push(fieldText('КОПИРАЙТ', d.copyright, v => { d.copyright = v; renderCanvas(); }));
      fields.push(fieldText('ГОРОДА', d.location, v => { d.location = v; renderCanvas(); }));
      break;

    case 'heading':
      fields.push(fieldText('ЗАГОЛОВОК', d.title, v => { d.title = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldTextarea('ОПИСАНИЕ', d.subtitle, v => { d.subtitle = v; renderCanvas(); }));
      break;

    case 'image':
      fields.push(fieldImage('ИЗОБРАЖЕНИЕ', d.src, v => { d.src = v; renderCanvas(); }));
      fields.push(fieldText('ALT-ТЕКСТ', d.alt, v => d.alt = v));
      break;

    case 'divider':
      fields.push(fieldText('СТИЛЬ', d.style || 'solid', v => d.style = v, 'solid, dashed, dotted'));
      break;

    case 'button':
      fields.push(fieldText('ТЕКСТ КНОПКИ', d.text, v => { d.text = v; renderCanvas(); renderBlockList(); }));
      fields.push(fieldText('ССЫЛКА', d.href, v => d.href = v));
      break;

    case 'gallery':
      fields.push(fieldImage('ДОБАВИТЬ ИЗОБРАЖЕНИЕ', '', v => {
        if (!d.images) d.images = [];
        d.images.push(v);
        openEditor(block.id);
      }));
      (d.images || []).forEach((src, gi) => {
        fields.push(fieldImagePreview(src, () => {
          d.images.splice(gi, 1);
          openEditor(block.id);
        }));
      });
      break;

    case 'columns':
      (d.cols || []).forEach((col, ci) => {
        fields.push(fieldTextarea(`КОЛОНКА ${ci + 1}`, col.text, v => { col.text = v; renderCanvas(); }));
      });
      fields.push(fieldAddItemBtn('Добавить колонку', () => {
        if (!d.cols) d.cols = [];
        d.cols.push({ text: 'Новая колонка' });
        openEditor(block.id);
      }));
      break;

    case 'form':
      fields.push(fieldListEditor('ПОЛЯ ФОРМЫ', d.fields || ['Имя', 'Email', 'Сообщение'], updated => { d.fields = updated; renderCanvas(); }));
      fields.push(fieldText('ТЕКСТ КНОПКИ', d.buttonText, v => { d.buttonText = v; renderCanvas(); }));
      break;
  }

  return fields;
}

// ---- Field builders ----
function fieldText(label, value, onChange, placeholder) {
  const group = document.createElement('div');
  group.className = 'field-group';
  group.innerHTML = `
    <label class="field-label">${label}</label>
    <input class="field-input" type="text" value="${esc(value || '')}" placeholder="${placeholder || ''}">
  `;
  group.querySelector('input').addEventListener('input', e => onChange(e.target.value));
  return group;
}

function fieldTextarea(label, value, onChange) {
  const group = document.createElement('div');
  group.className = 'field-group';
  group.innerHTML = `
    <label class="field-label">${label}</label>
    <textarea class="field-textarea">${esc(value || '')}</textarea>
  `;
  group.querySelector('textarea').addEventListener('input', e => onChange(e.target.value));
  return group;
}

function fieldCollapse(title, contentFn) {
  const wrap = document.createElement('div');
  wrap.className = 'field-collapse';
  wrap.innerHTML = `
    <div class="field-collapse-header">
      <span class="field-collapse-title">${title}</span>
      <span class="field-collapse-arrow">${icon('arrow', 14)}</span>
    </div>
    <div class="field-collapse-body"></div>
  `;
  const header = wrap.querySelector('.field-collapse-header');
  const body = wrap.querySelector('.field-collapse-body');

  header.onclick = () => {
    const isOpen = wrap.classList.toggle('open');
    if (isOpen && !body.hasChildNodes()) {
      const content = contentFn();
      if (content instanceof Node) body.appendChild(content);
      else body.innerHTML = content;
    }
  };
  return wrap;
}

function fieldImage(label, currentSrc, onChange) {
  const wrap = document.createElement('div');
  wrap.className = 'img-upload-area';
  wrap.innerHTML = `
    <label class="field-label">${label}</label>
    <div class="img-upload-tabs">
      <button class="img-tab active">ФОНОВОЕ ИЗОБРАЖЕНИЕ</button>
      <button class="img-tab">ТОЛЬКО ЦВЕТ</button>
      <button class="img-tab">ВИДЕО</button>
      <button class="img-tab">ГАЛЕРЕЯ</button>
    </div>
    <div>
      <button class="img-upload-btn">${icon('upload', 14)} Загрузить файл</button>
      <span class="img-upload-hint">Оптимальный размер 1680×900px</span>
    </div>
    ${currentSrc ? `
    <div class="img-preview">
      <img class="img-preview-thumb" src="${esc(currentSrc)}" alt="" onerror="this.style.background='#ddd'">
      <span class="img-preview-name">${esc(currentSrc.split('/').pop())}</span>
      <div class="img-preview-actions">
        <button title="Изменить">${icon('edit', 14)}</button>
        <button class="img-remove" title="Удалить">${icon('trash', 14)}</button>
      </div>
    </div>` : ''}
  `;

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.style.display = 'none';
  wrap.appendChild(input);

  wrap.querySelector('.img-upload-btn').onclick = () => input.click();

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => { onChange(e.target.result); openEditor(selectedBlockId); };
    reader.readAsDataURL(file);
  };

  const removeBtn = wrap.querySelector('.img-remove');
  if (removeBtn) {
    removeBtn.onclick = () => { onChange(''); openEditor(selectedBlockId); };
  }

  return wrap;
}

function fieldImagePreview(src, onRemove) {
  const wrap = document.createElement('div');
  wrap.style.padding = '0 20px 10px';
  wrap.innerHTML = `
    <div class="img-preview">
      <img class="img-preview-thumb" src="${esc(src)}" alt="">
      <span class="img-preview-name">${esc(src.substring(0, 40))}</span>
      <div class="img-preview-actions">
        <button class="img-remove" title="Удалить">${icon('trash', 14)}</button>
      </div>
    </div>
  `;
  wrap.querySelector('.img-remove').onclick = onRemove;
  return wrap;
}

function fieldListEditor(label, items, onChange) {
  const wrap = document.createElement('div');
  wrap.className = 'field-group';

  function render() {
    wrap.innerHTML = `<label class="field-label">${label}</label>`;
    items.forEach((item, i) => {
      const row = document.createElement('div');
      row.className = 'list-editor-item';
      row.innerHTML = `
        <input class="field-input" type="text" value="${esc(item)}">
        <button class="list-editor-remove" title="Удалить">${icon('x', 14)}</button>
      `;
      row.querySelector('input').addEventListener('input', e => {
        items[i] = e.target.value;
        onChange(items);
      });
      row.querySelector('button').onclick = () => {
        items.splice(i, 1);
        onChange(items);
        render();
      };
      wrap.appendChild(row);
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'list-editor-add';
    addBtn.innerHTML = `${icon('plus', 14)} Добавить пункт`;
    addBtn.onclick = () => {
      items.push('');
      onChange(items);
      render();
      wrap.querySelector('.list-editor-item:last-of-type input').focus();
    };
    wrap.appendChild(addBtn);
  }

  render();
  return wrap;
}

function fieldButtonList(buttons, onChange) {
  const wrap = document.createDocumentFragment();
  (buttons || []).forEach((btn, i) => {
    const group = document.createElement('div');
    group.className = 'field-group';
    group.innerHTML = `
      <label class="field-label">КНОПКА ${i + 1}</label>
      <input class="field-input btn-text" type="text" value="${esc(btn.text)}" placeholder="Текст кнопки" style="margin-bottom:8px">
      <input class="field-input btn-href" type="text" value="${esc(btn.href)}" placeholder="Ссылка">
      <div class="btn-style-selector">
        <button class="btn-style-opt ${btn.style === 'primary' ? 'active' : ''}" data-style="primary">Основная</button>
        <button class="btn-style-opt ${btn.style === 'ghost' ? 'active' : ''}" data-style="ghost">Контурная</button>
      </div>
    `;
    group.querySelector('.btn-text').addEventListener('input', e => { btn.text = e.target.value; onChange(buttons); });
    group.querySelector('.btn-href').addEventListener('input', e => { btn.href = e.target.value; onChange(buttons); });
    group.querySelectorAll('.btn-style-opt').forEach(opt => {
      opt.onclick = () => {
        group.querySelectorAll('.btn-style-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        btn.style = opt.dataset.style;
        onChange(buttons);
      };
    });
    wrap.appendChild(group);
  });
  return wrap;
}

function fieldNavLinks(links, onChange) {
  const wrap = document.createDocumentFragment();
  const group = document.createElement('div');
  group.className = 'field-group';

  links.forEach((link, i) => {
    const row = document.createElement('div');
    row.className = 'list-editor-item';
    row.innerHTML = `
      <input class="field-input" type="text" value="${esc(link.text)}" placeholder="Текст" style="flex:1">
      <input class="field-input" type="text" value="${esc(link.href)}" placeholder="Ссылка" style="flex:1">
      <button class="list-editor-remove" title="Удалить">${icon('x', 14)}</button>
    `;
    const inputs = row.querySelectorAll('input');
    inputs[0].addEventListener('input', e => { link.text = e.target.value; onChange(links); });
    inputs[1].addEventListener('input', e => { link.href = e.target.value; onChange(links); });
    row.querySelector('button').onclick = () => {
      links.splice(i, 1);
      onChange(links);
      openEditor(selectedBlockId);
    };
    group.appendChild(row);
  });

  const addBtn = document.createElement('button');
  addBtn.className = 'list-editor-add';
  addBtn.innerHTML = `${icon('plus', 14)} Добавить ссылку`;
  addBtn.onclick = () => {
    links.push({ text: 'Новая ссылка', href: '#' });
    onChange(links);
    openEditor(selectedBlockId);
  };
  group.appendChild(addBtn);
  wrap.appendChild(group);
  return wrap;
}

function fieldAddItemBtn(text, onClick) {
  const wrap = document.createElement('div');
  wrap.className = 'field-group';
  const btn = document.createElement('button');
  btn.className = 'list-editor-add';
  btn.innerHTML = `${icon('plus', 14)} ${text}`;
  btn.onclick = onClick;
  wrap.appendChild(btn);
  return wrap;
}

// ---- Library ----
function renderLibrary() {
  const container = document.getElementById('libList');
  container.innerHTML = '';

  LIBRARY_BLOCKS.forEach(lib => {
    const meta = BLOCK_TYPES[lib.type];
    const el = document.createElement('div');
    el.className = 'lib-item';
    el.innerHTML = `
      <div class="lib-item-icon">${icon(meta.icon, 20)}</div>
      <div>
        <div class="lib-item-name">${meta.label}</div>
        <div class="lib-item-desc">${lib.desc}</div>
      </div>
      <div class="lib-item-arrow">${icon('arrow', 14)}</div>
    `;
    el.onclick = () => addBlock(lib.type);
    container.appendChild(el);
  });
}

function addBlock(type) {
  const newBlock = {
    id: type + '-' + Date.now(),
    type: type,
    data: getDefaultBlockData(type)
  };

  if (insertAfterIdx >= 0 && insertAfterIdx < siteData.blocks.length) {
    siteData.blocks.splice(insertAfterIdx + 1, 0, newBlock);
  } else {
    siteData.blocks.push(newBlock);
  }
  insertAfterIdx = -1;
  syncStructure();

  showBlockList();
  renderBlockList();
  renderCanvas();
  openEditor(newBlock.id);
  toast(`Блок «${BLOCK_TYPES[type].label}» добавлен`);
}

function getDefaultBlockData(type) {
  switch (type) {
    case 'cover': return { kicker: '', title: 'Заголовок', description: 'Описание', buttons: [{ text: 'Кнопка', href: '#', style: 'primary' }], bgType: 'image', bgImage: '', bgVideo: '' };
    case 'features': return { title: 'Заголовок секции', subtitle: 'Описание секции', cards: [{ image: '', title: 'Карточка 1', items: ['Пункт 1', 'Пункт 2'], link: '#', linkText: 'Подробнее' }] };
    case 'slat': return { kicker: 'Подзаголовок', titleA: 'Заголовок\nсекции', titleB: 'Альтернативный\nзаголовок', link: '#', linkText: 'Подробнее', bgImage: '', bgImage2: '' };
    case 'text': return { text: 'Введите текст параграфа здесь.' };
    case 'partners': return { title: 'Партнёры', subtitle: 'Описание', items: [{ name: 'Компания', desc: 'Описание' }] };
    case 'contacts': return { title: 'Контакты', subtitle: 'Свяжитесь с нами', offices: [{ label: 'ОФИС', address: 'Адрес' }], phone: '+7 000 000 00 00', email: 'info@example.com', formFields: ['Имя', 'Email', 'Сообщение'], buttonText: 'Отправить' };
    case 'nav': return { brand: 'BRAND', phone: '+7 000 000 00 00', links: [{ text: 'Главная', href: '#' }] };
    case 'footer': return { brand: 'BRAND', description: 'Описание компании', copyright: '© 2026 Company', location: 'Город' };
    case 'heading': return { title: 'Заголовок', subtitle: 'Описание' };
    case 'image': return { src: '', alt: '' };
    case 'gallery': return { images: [] };
    case 'divider': return { style: 'solid' };
    case 'button': return { text: 'Кнопка', href: '#' };
    case 'columns': return { cols: [{ text: 'Колонка 1' }, { text: 'Колонка 2' }] };
    case 'form': return { fields: ['Имя', 'Email', 'Сообщение'], buttonText: 'Отправить' };
    default: return {};
  }
}

// ---- Start ----
init();
