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

/* ---------- плавная петля видео ---------- */
const hv = document.querySelector('video.hero-bg');
if (hv) {
  hv.addEventListener('timeupdate', () => {
    const left = hv.duration - hv.currentTime;
    if (left < 2.5) hv.style.opacity = left / 2.5;
    else if (hv.currentTime < 1.5) hv.style.opacity = hv.currentTime / 1.5;
    else hv.style.opacity = 1;
  });
}

/* ---------- spotlight на карточках ---------- */
document.querySelectorAll('.dir,.card,.feat,.step,.office,.logo,form').forEach(el => {
  const g = document.createElement('div');
  g.className = 'glow';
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

/* ---------- floating social widget ---------- */
(function () {
  var w = document.createElement('div');
  w.id = 'chat-widget';
  w.innerHTML =
    '<div id="chat-links" class="chat-links">' +
      '<a class="chat-link chat-link-ig" href="https://www.instagram.com/yanartas480?bqrl=bHA5ampoYWFyMzlp" target="_blank" rel="noopener" aria-label="Instagram">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>' +
      '</a>' +
      '<a class="chat-link chat-link-fb" href="https://www.facebook.com/share/1JJTmPfwgz/" target="_blank" rel="noopener" aria-label="Facebook">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>' +
      '</a>' +
      '<a class="chat-link chat-link-wa" href="https://wa.me/905523694714" target="_blank" rel="noopener" aria-label="WhatsApp">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>' +
      '</a>' +
    '</div>' +
    '<button id="chat-toggle" aria-label="Открыть контакты" aria-expanded="false">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
    '</button>';
  document.body.appendChild(w);

  var up = document.createElement('a');
  up.id = 'scroll-top';
  up.className = 'chat-link chat-link-up';
  up.href = '#';
  up.setAttribute('aria-label', 'Наверх');
  up.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(up);

  var toggle = document.getElementById('chat-toggle');
  var links  = document.getElementById('chat-links');

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  up.addEventListener('click', function (e) {
    e.preventDefault();
    scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
