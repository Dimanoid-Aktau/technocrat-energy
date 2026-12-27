/* load-content.js — подгружает данные из site-data.json и патчит DOM.
   Если файл не найден — показывается оригинальный HTML без изменений. */
(function () {
  // /en/ и /tr/ лежат на уровень ниже корня, где находится site-data.json
  const depth = location.pathname.replace(/\/[^/]*$/, '/').split('/').length - 2;
  const base = '../'.repeat(depth);
  const lang = (document.documentElement.lang || 'ru').slice(0, 2).toLowerCase();

  fetch(base + 'site-data.json', { cache: 'no-store' })
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (!data) return;
      // старый формат — один язык; новый — { ru, en, tr }
      const set = data.blocks ? data : data[lang] || data.ru;
      if (set && set.blocks) apply(set.blocks);
    })
    .catch(() => {});

  // Заменяет текст, сохраняя инлайновые SVG-иконки из вёрстки.
  function setText(el, text) {
    if (!el || text == null) return;
    const svgs = [...el.querySelectorAll(':scope > svg')];
    el.textContent = text;
    svgs.reverse().forEach(s => el.prepend(s));
  }

  function setLines(nodes, text) {
    if (text == null) return;
    const lines = String(text).split('\n');
    nodes.forEach((n, i) => { if (lines[i] != null) n.textContent = lines[i]; });
  }

  function setAddress(el, text) {
    if (!el || text == null) return;
    el.innerHTML = String(text).split('\n')
      .map(l => l.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])))
      .join('<br>');
  }

  const SLAT = { 'slat-ai': 'ai', 'slat-heat': 'heat', 'slat-solar': 'supply', 'slat-water': 'water' };
  const DESC = { 'desc-ai': 0, 'desc-heat': 1, 'desc-solar': 2, 'desc-water': 3 };

  function apply(blocks) {
    const descs = document.querySelectorAll('.slat-desc p');

    blocks.forEach(b => {
      const d = b.data || {};

      if (b.id in SLAT) {
        const slat = document.getElementById(SLAT[b.id]);
        if (!slat) return;
        setText(slat.querySelector('.slat-kicker'), d.kicker);
        setLines([...slat.querySelectorAll('.slat-title-a span')], d.titleA);
        setLines([...slat.querySelectorAll('.slat-title-b span')], d.titleB);
        const link = slat.querySelector('.slat-link');
        if (link) { setText(link, d.linkText); if (d.link) link.href = d.link; }
        return;
      }

      if (b.id in DESC) {
        setText(descs[DESC[b.id]], d.text);
        return;
      }

      switch (b.id) {
        case 'nav': {
          const logo = document.querySelector('#hdr .logo-img');
          if (logo && d.brand) logo.alt = d.brand;
          const calls = document.querySelectorAll('#hdr .call');
          if (calls[0] && d.phone) { setText(calls[0], d.phone); calls[0].href = 'tel:' + d.phone.replace(/[^\d+]/g, ''); }
          if (calls[1] && d.email) { setText(calls[1], d.email); calls[1].href = 'mailto:' + d.email; }
          const items = document.querySelectorAll('#menu li:not(.lang) a');
          (d.links || []).forEach((l, i) => {
            if (!items[i]) return;
            items[i].textContent = l.text;
            if (l.href) items[i].href = l.href;
          });
          break;
        }

        case 'hero': {
          setLines([...document.querySelectorAll('.hero h1 span')], d.title);
          setText(document.querySelector('.hero .lead-d'), d.description);
          setText(document.querySelector('.hero .lead-m'), d.descriptionMobile);
          const btns = document.querySelectorAll('.hero .cta-row a');
          (d.buttons || []).forEach((btn, i) => {
            if (!btns[i]) return;
            btns[i].textContent = btn.text;
            if (btn.href) btns[i].href = btn.href;
          });
          break;
        }

        case 'directions': {
          setText(document.querySelector('#directions .sec-head h2'), d.title);
          setText(document.querySelector('#directions .sec-head p'), d.subtitle);
          const cards = document.querySelectorAll('#directions .dir');
          (d.cards || []).forEach((c, i) => {
            const card = cards[i];
            if (!card) return;
            const img = card.querySelector('img.shot');
            if (img && c.image) img.src = c.image;
            setText(card.querySelector('h3'), c.title);
            const lis = card.querySelectorAll('ul li');
            (c.items || []).forEach((t, j) => setText(lis[j], t));
            const more = card.querySelector('a.more');
            if (more) {
              const svg = more.querySelector('svg');
              more.textContent = c.linkText || '';
              if (svg) more.append(svg);
              if (c.link) more.href = c.link;
            }
          });
          break;
        }

        case 'cooperation': {
          setText(document.querySelector('#cooperation .sec-head h2'), d.title);
          setText(document.querySelector('#cooperation .sec-head p'), d.subtitle);
          const feats = document.querySelectorAll('#cooperation .feat');
          (d.items || []).forEach((it, i) => {
            if (!feats[i]) return;
            setText(feats[i].querySelector('h3'), it.name);
            setText(feats[i].querySelector('p'), it.desc);
          });
          break;
        }

        case 'coop-note': {
          const note = document.querySelector('#cooperation .wrap > p.rv');
          if (note && d.text != null) {
            const link = note.querySelector('a');
            note.textContent = d.text + ' ';
            if (link) note.append(link, '.');
          }
          break;
        }

        case 'contacts': {
          setText(document.querySelector('#contacts .sec-head h2'), d.title);
          setText(document.querySelector('#contacts .sec-head p'), d.subtitle);
          const offices = document.querySelectorAll('#contacts .office');
          (d.offices || []).forEach((o, i) => {
            if (!offices[i]) return;
            setText(offices[i].querySelector('.lbl'), o.label);
            setAddress(offices[i].querySelector('address'), o.address);
          });
          const pills = document.querySelectorAll('#contacts .link-pill');
          if (pills[0] && d.phone) {
            setText(pills[0], 'WhatsApp ' + d.phone);
            pills[0].href = 'https://wa.me/' + d.phone.replace(/\D/g, '');
          }
          if (pills[1] && d.email) { setText(pills[1], d.email); pills[1].href = 'mailto:' + d.email; }
          const labels = document.querySelectorAll('#contacts form .field label');
          (d.formFields || []).forEach((f, i) => { if (labels[i]) labels[i].textContent = f; });
          setText(document.querySelector('#contacts form button[type=submit]'), d.buttonText);
          break;
        }

        case 'footer': {
          const logo = document.querySelector('footer .logo-img');
          if (logo && d.brand) logo.alt = d.brand;
          setText(document.querySelector('footer .foot p'), d.description);
          const copy = document.querySelectorAll('footer .copy span');
          if (copy[0]) setText(copy[0], d.copyright);
          if (copy[1]) setText(copy[1], d.location);
          break;
        }
      }
    });
  }
})();
