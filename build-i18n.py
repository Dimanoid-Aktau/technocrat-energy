"""Собирает /en/ и /tr/ из русских страниц и словарей в i18n/.

Русские файлы в корне — единственный источник разметки. Меняете их,
запускаете `python build-i18n.py` — языковые версии пересобираются.
Новые строки, которых нет в словаре, скрипт перечисляет и оставляет
по-русски, чтобы пропуск был виден, а не потерялся.
"""

import io, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PAGES = {'index.html': '', 'ai.html': 'ai.html', 'heat.html': 'heat.html',
         'solar.html': 'solar.html', 'water.html': 'water.html'}
LANGS = {'en': ('en-US', 'en_US'), 'tr': ('tr-TR', 'tr_TR')}
ATTRS = ('alt', 'placeholder', 'aria-label', 'title', 'content',
         'data-ok', 'data-err', 'data-sending', 'value')
# пути к файлам в корне: из подпапки до них на уровень выше
ASSETS = r'(img/|style\.css|app\.js|slat-shutter\.js|load-content\.js|hero-mobile\.mp4|20261129_104353_UTC_0\.mp4)'
CYR = re.compile(r'[Ѐ-ӿ]')


def read(path):
    with io.open(path, encoding='utf-8') as f:
        return f.read()


def write(path, text):
    with io.open(path, 'w', encoding='utf-8') as f:
        f.write(text)


def translate(html, dic, missing):
    """Переводит только текст и значения атрибутов, разметку не трогает."""
    # содержимое script/style — код, а не текст страницы: прячем на время замены
    kept = []

    def stash(m):
        kept.append(m.group(0))
        return '\x00%d\x00' % (len(kept) - 1)

    html = re.sub(r'<(script|style)\b[^>]*>.*?</\1>', stash, html, flags=re.S)

    def text_node(m):
        before, body, after = m.group(1), m.group(2), m.group(3)
        key = re.sub(r'\s+', ' ', body).strip()
        if not key or not CYR.search(key):
            return m.group(0)
        if key not in dic:
            missing.add(key)
            return m.group(0)
        return before + dic[key] + after

    # (отступ)(текст)(хвостовые пробелы) между закрывающей и открывающей скобкой
    html = re.sub(r'(?<=>)(\s*)([^<>]*?)(\s*)(?=<)', text_node, html)

    for attr in ATTRS:
        def attr_val(m, attr=attr):
            key = re.sub(r'\s+', ' ', m.group(1)).strip()
            if not CYR.search(key):
                return m.group(0)
            if key not in dic:
                missing.add(key)
                return m.group(0)
            return '%s="%s"' % (attr, dic[key])
        html = re.sub(r'%s="([^"]*)"' % attr, attr_val, html)

    return re.sub(r'\x00(\d+)\x00', lambda m: kept[int(m.group(1))], html)


def localize(html, lang, page):
    html_lang, og_locale = LANGS[lang]
    html = re.sub(r'<html lang="[^"]*"', '<html lang="%s"' % html_lang, html, count=1)

    # ссылки на файлы в корне
    html = re.sub(r'(?<=["\'])' + ASSETS, r'../\1', html)

    # canonical и og:url ведут на эту языковую версию
    base = 'https://technocratenergy.com/'
    html = html.replace('<link rel="canonical" href="%s%s">' % (base, page),
                        '<link rel="canonical" href="%s%s/%s">' % (base, lang, page), 1)
    html = html.replace('<meta property="og:url" content="%s%s">' % (base, page),
                        '<meta property="og:url" content="%s%s/%s">' % (base, lang, page), 1)
    html = html.replace('<meta property="og:locale" content="ru_RU">',
                        '<meta property="og:locale" content="%s">' % og_locale, 1)

    # переключатель: отмечен текущий язык
    html = html.replace('data-lang="ru" class="on"', 'data-lang="ru"', 1)
    html = html.replace('data-lang="%s"' % lang, 'data-lang="%s" class="on"' % lang, 1)

    # определение языка нужно только на русской версии — здесь уже выбран
    html = re.sub(r'<script>/\* Язык по стране.*?</script>\n', '', html, flags=re.S)

    if page == '':  # разметка организации на главной
        html = html.replace('"inLanguage":"ru"', '"inLanguage":"%s"' % lang, 1)
    return html


def main():
    missing = {}
    for lang in LANGS:
        dic = json.load(io.open(os.path.join(ROOT, 'i18n', lang + '.json'), encoding='utf-8'))
        gone = set()
        out_dir = os.path.join(ROOT, lang)
        if not os.path.isdir(out_dir):
            os.makedirs(out_dir)
        for src, page in PAGES.items():
            html = translate(read(os.path.join(ROOT, src)), dic, gone)
            write(os.path.join(out_dir, src), localize(html, lang, page))
        missing[lang] = gone
        print('%s/: собрано страниц %d' % (lang, len(PAGES)))

    bad = False
    for lang, gone in missing.items():
        if gone:
            bad = True
            print('\n%s — нет перевода для %d строк:' % (lang, len(gone)))
            for s in sorted(gone):
                print('  ', s)
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
