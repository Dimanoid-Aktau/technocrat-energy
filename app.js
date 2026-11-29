const LANG = document.documentElement.lang || 'ru';
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- шапка: фон и индикатор прокрутки ---------- */
const hdr = document.getElementById('hdr');
const bar = document.getElementById('progress');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 24);
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
}, {passive: true});

/* ---------- мобильное меню ---------- */
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') menu.classList.remove('open'); });

/* Выездов блоков при прокрутке здесь намеренно нет: одно продуманное
   движение в первом экране читается лучше, чем эффект на каждом разделе. */

/* ---------- числа ---------- */
const fmt = (n, d) => n.toLocaleString(LANG, {minimumFractionDigits: d, maximumFractionDigits: d});

/** "101,6 МВт" -> {num: 101.6, dec: 1, tail: " МВт"}; null, если числа нет */
function parseFigure(text) {
  const m = text.match(/^([\d   .,]*\d)(.*)$/s);
  if (!m) return null;
  const raw = m[1].replace(/[  \s]/g, '');
  // Разделитель перед 1–2 цифрами в конце — десятичный, все прочие разделяют
  // тысячи. Без этого "6,000" и "6.000" читались бы как шесть.
  const at = raw.search(/[.,]\d{1,2}$/);
  const num = at === -1
    ? parseFloat(raw.replace(/[.,]/g, ''))
    : parseFloat(raw.slice(0, at).replace(/[.,]/g, '') + '.' + raw.slice(at + 1));
  return isNaN(num) ? null : {num, dec: at === -1 ? 0 : raw.length - at - 1, tail: m[2]};
}

/* ---------- счётчик суммарной мощности ---------- */
document.querySelectorAll('.index-plate .fig').forEach(el => {
  const f = parseFigure(el.textContent.trim());
  if (!f) return;
  if (CALM) { el.textContent = fmt(f.num, f.dec) + f.tail; return; }
  let t0 = 0;
  const dur = 1100;
  const step = t => {
    if (!t0) t0 = t;
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = fmt(f.num * (1 - Math.pow(1 - p, 3)), f.dec) + f.tail;
    if (p < 1) requestAnimationFrame(step);
  };
  // Обнуляем только в момент старта: иначе ниже сгиба цифра так и висит «0».
  new IntersectionObserver((es, ob) => {
    if (!es[0].isIntersecting) return;
    ob.disconnect();
    el.textContent = fmt(0, f.dec) + f.tail;
    requestAnimationFrame(step);
  }).observe(el);
});

/* ---------- горизонтальная гистограмма ---------- */
/* Данные берём из карточек проектов, которые и так есть на странице: подписи
   приходят на нужном языке сами, а карточки служат табличным представлением. */
document.querySelectorAll('[data-chart]').forEach(box => {
  const key = box.dataset.chart;                       // имя data-атрибута карточки
  const rows = [...document.querySelectorAll(box.dataset.from)]
    .map(card => {
      const v = parseFloat(card.dataset[key]);
      const place = (card.querySelector('.place')?.textContent || '').trim();
      return {name: place.split(',')[0].trim(), value: v};
    })
    .filter(r => !isNaN(r.value))
    .sort((a, b) => b.value - a.value);
  if (rows.length < 2) return;

  const max = rows[0].value;
  const dec = +(box.dataset.dec || 0);
  const unit = box.dataset.unit || '';
  box.innerHTML = rows.map(r => `
    <div class="bar-row" title="${r.name}: ${fmt(r.value, dec)} ${unit}">
      <span class="bar-name">${r.name}</span>
      <span class="bar-track"><span class="bar-fill" style="--w:${(r.value / max * 100).toFixed(2)}%"></span></span>
      <span class="bar-val">${fmt(r.value, dec)}</span>
    </div>`).join('');
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', `${box.dataset.title || ''} ${rows.map(r => `${r.name} ${fmt(r.value, dec)} ${unit}`).join('; ')}`);

  // ширину задаём после появления в кадре, чтобы полосы выезжали
  new IntersectionObserver((es, ob) => {
    if (!es[0].isIntersecting) return;
    box.classList.add('drawn');
    ob.disconnect();
  }, {rootMargin: '0px 0px -10%'}).observe(box);
});

/* ---------- spotlight на карточках контактов ---------- */
document.querySelectorAll('.office').forEach(el => {
  const g = document.createElement('div');
  g.className = 'office-glow';
  el.prepend(g);
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    g.style.background = 'radial-gradient(320px circle at ' +
      (e.clientX - r.left) + 'px ' + (e.clientY - r.top) +
      'px, rgba(255,176,32,.12), transparent 70%)';
  });
});

/* ---------- форма заявок ---------- */
const form = document.querySelector('form[data-ajax]');
if (form) {
  const status = form.querySelector('.form-status');
  const btn = form.querySelector('button[type=submit]');
  const label = btn.textContent;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status';
    btn.disabled = true;
    btn.textContent = form.dataset.sending;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {'Accept': 'application/json'}
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed');
      form.reset();
      status.textContent = form.dataset.ok;
      status.classList.add('ok');
    } catch (err) {
      status.textContent = form.dataset.err;
      status.classList.add('err');
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}
