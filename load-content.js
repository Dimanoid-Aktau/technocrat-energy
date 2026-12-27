/* load-content.js — подгружает данные из site-data.json и патчит DOM.
   Если файл не найден — показывается оригинальный HTML без изменений. */
(function () {
  fetch('site-data.json')
    .then(function (r) { return r.ok ? r.json() : null; })
    .catch(function () { return null; })
    .then(function (data) {
      if (!data || !data.blocks) return;

      var map = {};
      data.blocks.forEach(function (b) { map[b.id] = b.data; });

      // -- Навигация --
      var nav = map.nav;
      if (nav) {
        var callEl = document.querySelector('#hdr .call');
        if (callEl) setTextKeepSvg(callEl, nav.phone);
        var menuLinks = document.querySelectorAll('#menu li a');
        (nav.links || []).forEach(function (l, i) {
          if (menuLinks[i]) { menuLinks[i].textContent = l.text; menuLinks[i].href = l.href; }
        });
      }

      // -- Обложка --
      var hero = map.hero;
      if (hero) {
        var spans = document.querySelectorAll('.hero h1 span');
        (hero.title || '').split('\n').forEach(function (t, i) {
          if (spans[i]) spans[i].textContent = t;
        });
        var lead = document.querySelector('.hero .lead');
        if (lead) lead.textContent = hero.description;
        var btns = document.querySelectorAll('.hero .cta-row a');
        (hero.buttons || []).forEach(function (b, i) {
          if (btns[i]) { btns[i].textContent = b.text; btns[i].href = b.href; }
        });
        if (hero.bgImage) {
          var vid = document.querySelector('.hero-bg');
          if (vid) vid.poster = hero.bgImage;
        }
      }

      // -- Направления --
      var dirs = map.directions;
      if (dirs) {
        setText('#directions .sec-head h2', dirs.title);
        setText('#directions .sec-head p', dirs.subtitle);
        var cards = document.querySelectorAll('#directions .dir');
        (dirs.cards || []).forEach(function (c, i) {
          if (!cards[i]) return;
          var el = cards[i];
          var h3 = el.querySelector('h3'); if (h3) h3.textContent = c.title;
          var img = el.querySelector('.shot'); if (img && c.image) img.src = c.image;
          var lis = el.querySelectorAll('li');
          (c.items || []).forEach(function (item, j) {
            if (lis[j]) setTextKeepSvg(lis[j], item);
          });
          var more = el.querySelector('.more');
          if (more) { setTextKeepSvg(more, c.linkText || ''); if (c.link) more.href = c.link; }
        });
      }

      // -- Секции с фото (slat) --
      var slats = document.querySelectorAll('.slat-hero');
      var slatDescs = document.querySelectorAll('.slat-desc');
      var slatMap = [
        { id: 'slat-solar', descId: 'desc-solar' },
        { id: 'slat-water', descId: 'desc-water' },
        { id: 'slat-heat',  descId: 'desc-heat' }
      ];
      slatMap.forEach(function (s, i) {
        var d = map[s.id];
        if (!d || !slats[i]) return;
        var el = slats[i];
        var kicker = el.querySelector('.slat-kicker');
        if (kicker) kicker.textContent = d.kicker;
        var ta = el.querySelectorAll('.slat-title-a span');
        (d.titleA || '').split('\n').forEach(function (t, j) { if (ta[j]) ta[j].textContent = t; });
        var tb = el.querySelectorAll('.slat-title-b span');
        (d.titleB || '').split('\n').forEach(function (t, j) { if (tb[j]) tb[j].textContent = t; });
        var link = el.querySelector('.slat-link');
        if (link) { setTextKeepSvg(link, d.linkText || ''); if (d.link) link.href = d.link; }

        var dd = map[s.descId];
        if (dd && slatDescs[i]) {
          var p = slatDescs[i].querySelector('p');
          if (p) p.textContent = dd.text;
        }
      });

      // -- Партнёры --
      var part = map.partners;
      if (part) {
        setText('#partners .sec-head h2', part.title);
        setText('#partners .sec-head p', part.subtitle);
        var logos = document.querySelectorAll('#partners .logo');
        (part.items || []).forEach(function (p, i) {
          if (!logos[i]) return;
          var small = logos[i].querySelector('small');
          var first = logos[i].firstChild;
          if (first && first.nodeType === 3) first.textContent = p.name;
          else if (first && first.nodeType === 1 && first.tagName !== 'SMALL') first.textContent = p.name;
          if (small) small.textContent = p.desc;
        });
      }

      // -- Контакты --
      var cont = map.contacts;
      if (cont) {
        setText('#contacts .sec-head h2', cont.title);
        setText('#contacts .sec-head p', cont.subtitle);
        var offices = document.querySelectorAll('#contacts .office');
        (cont.offices || []).forEach(function (o, i) {
          if (!offices[i]) return;
          var lbl = offices[i].querySelector('.lbl');
          var addr = offices[i].querySelector('address');
          if (lbl) lbl.textContent = o.label;
          if (addr) addr.innerHTML = esc(o.address).replace(/\n/g, '<br>');
        });
        var pills = document.querySelectorAll('#contacts .link-pill');
        if (pills[0] && cont.phone) setTextKeepSvg(pills[0], cont.phone);
        if (pills[1] && cont.email) setTextKeepSvg(pills[1], cont.email);
        var submitBtn = document.querySelector('#contacts button[type="submit"]');
        if (submitBtn && cont.buttonText) submitBtn.textContent = cont.buttonText;
      }

      // -- Подвал --
      var foot = map.footer;
      if (foot) {
        var footP = document.querySelector('footer .foot > div > p');
        if (footP) footP.textContent = foot.description;
        var copySpans = document.querySelectorAll('footer .copy span');
        if (copySpans[0]) copySpans[0].textContent = foot.copyright;
        if (copySpans[1]) copySpans[1].textContent = foot.location;
      }
    });

  // -- Helpers --
  function setText(sel, text) {
    var el = document.querySelector(sel);
    if (el) el.textContent = text;
  }

  function setTextKeepSvg(el, text) {
    if (!el) return;
    var svgs = Array.prototype.slice.call(el.querySelectorAll('svg'));
    el.textContent = text;
    svgs.forEach(function (s) { el.prepend(s); });
    if (svgs.length) el.prepend(document.createTextNode(''));
  }

  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }
})();
