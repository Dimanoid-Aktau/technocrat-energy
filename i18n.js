/* Переключатель языков.
   Ключ словаря — сам русский текст со страницы, поэтому разметку трогать не нужно:
   русский остаётся в HTML и работает даже если этот файл не загрузится. */
(function () {
'use strict';

var DICT = {
en: {
/* --- навигация и подвал --- */
'Направления':'Solutions',
'Солнечные станции':'Solar plants',
'Опреснение':'Desalination',
'Обогреватели':'Heaters',
'Партнёры':'Partners',
'Контакты':'Contact',
'Меню':'Menu',
'Все направления':'All solutions',
'Международная энергетическая компания: решения для отопления, солнечные энергетические системы и водная инфраструктура.':'An international energy company: heating solutions, solar power systems and water infrastructure.',
'© 2026 TECHNOCRAT ENERGY LLC. Все права защищены.':'© 2026 TECHNOCRAT ENERGY LLC. All rights reserved.',
'Анталья, Турция · Сакраменто, США':'Antalya, Türkiye · Sacramento, USA',

/* --- главная: первый экран --- */
'Technocrat Energy — энергетика, производство, инфраструктура':'Technocrat Energy — power, manufacturing, infrastructure',
'Солнечные электростанции под ключ, опреснение морской воды, производство кварцевых обогревателей. Более 101 МВт введённых мощностей.':'Turnkey solar power plants, seawater desalination and quartz heater manufacturing. Over 101 MW commissioned.',
'Энергетика':'Power',
'Производство':'Manufacturing',
'Инфраструктура':'Infrastructure',
'Проектируем, строим и обслуживаем солнечные электростанции, системы опреснения и водоподготовки, производим кварцевые обогреватели. Полный цикл — от расчёта до ввода объекта в эксплуатацию.':'We design, build and service solar power plants, desalination and water treatment systems, and manufacture quartz heaters. Full cycle — from calculation to commissioning.',
'Рассчитать проект':'Request a calculation',
'Реализованные объекты':'Completed projects',

/* --- главная: направления --- */
'Три направления, один подход — под ключ':'Three fields, one approach — turnkey',
'Мы не перепродаём оборудование. Мы считаем, проектируем, монтируем и сопровождаем объект весь срок его службы.':'We do not resell equipment. We calculate, design, install and support the facility throughout its service life.',
'Солнечные электростанции':'Solar power plants',
'Экономия на электроэнергии с первого месяца':'Lower electricity bills from month one',
'Энергонезависимость и надёжность снабжения':'Energy independence and reliable supply',
'Окупаемость — порядка 6 лет':'Payback of roughly 6 years',
'Смотреть объекты':'View projects',
'Опреснение и водоподготовка':'Desalination and water treatment',
'Доступ к неиссякаемому источнику воды':'Access to an inexhaustible water source',
'Снижение нагрузки на природные источники':'Less strain on natural sources',
'Стабильное качество: обратный осмос + SCADA':'Consistent quality: reverse osmosis + SCADA',
'Кварцевые обогреватели':'Quartz heaters',
'Не сушат воздух, работают бесшумно':'They do not dry the air and run silently',
'Ресурс 25 лет, гарантия 5 лет':'25-year service life, 5-year warranty',
'КПД нагревательного элемента выше 98%':'Heating element efficiency above 98%',
'Смотреть производство':'View manufacturing',

/* --- главная: разделы --- */
'Солнечные':'Solar',
'электростанции':'power plants',
'101,6 МВт':'101.6 MW',
'введённой мощности':'of commissioned capacity',
'8 солнечных электростанций общей мощностью 101,6 МВт — построены под ключ совместно с CW Energy. Полный цикл: проектирование, поставка оборудования, монтаж и подключение к сети.':'Eight solar power plants with a combined capacity of 101.6 MW, built turnkey together with CW Energy. Full cycle: design, equipment supply, installation and grid connection.',
'и водоподготовка':'and water treatment',
'Чистая вода':'Clean water',
'для промышленности':'for industry',
'Обратный осмос, ультрафильтрация и мобильные контейнерные комплексы — от опреснения морской воды до многоступенчатой очистки для промышленных объектов. Совместные решения с AVT Automation и TAF Teknik Arıtma.':'Reverse osmosis, ultrafiltration and mobile container units — from seawater desalination to multi-stage treatment for industrial sites. Joint solutions with AVT Automation and TAF Teknik Arıtma.',
'Кварцевые':'Quartz',
'обогреватели':'heaters',
'Технология':'The technology',
'комфортного тепла':'of comfortable warmth',
'Кварцевые обогреватели Yanartas: КПД выше 98%, ресурс более 25 лет, бесшумная работа без осушения воздуха. Собственная разработка и производственный альянс с YANARTAS.':'Yanartaş quartz heaters: over 98% efficiency, a service life beyond 25 years, silent operation without drying the air. Our own design, manufactured through our alliance with YANARTAŞ.',

/* --- главная: партнёры --- */
'Работаем с теми, кто отвечает за результат':'We work with those who answer for the result',
'Долгосрочные отношения с компаниями разного масштаба — от локальных поставщиков до международных корпораций. Это позволяет собирать комплексные решения и быстро адаптироваться к изменениям рынка.':'Long-term relationships with companies of every size, from local suppliers to international corporations. That lets us assemble complete solutions and adapt quickly as the market shifts.',
'Инжиниринг и автоматизация':'Engineering and automation',
'Водоподготовка':'Water treatment',
'Производство обогревателей':'Heater manufacturing',
'Промышленное строительство':'Industrial construction',
'Заинтересованы в партнёрстве или спонсорстве?':'Interested in a partnership or sponsorship?',
'Напишите нам':'Write to us',

/* --- главная: контакты и форма --- */
'Расскажите о задаче — вернёмся с расчётом':'Tell us about the project — we will come back with figures',
'Для поддержания взаимовыгодного диалога и обмена актуальной информацией свяжитесь с нами любым удобным способом.':'Get in touch however suits you best, and we will keep the conversation and the information flowing both ways.',
'ГОЛОВНОЙ ОФИС':'HEAD OFFICE',
'Альтынкум Мах., 459 ск., Варол 6, кв. 9, внутр. дверь 5':'Altınkum Mah., 459 Sk., Varol 6, Apt. 9, Interior Door 5',
'Коньяалты / Анталья, Турция':'Konyaaltı / Antalya, Türkiye',
'ДОЧЕРНЯЯ КОМПАНИЯ':'SUBSIDIARY',
'Сакраменто, Калифорния 95825, США':'Sacramento, California 95825, USA',
'ВАШЕ ИМЯ':'YOUR NAME',
'ТЕЛЕФОН ИЛИ E-MAIL':'PHONE OR E-MAIL',
'НАПРАВЛЕНИЕ':'SUBJECT',
'Солнечная электростанция':'Solar power plant',
'Опреснение / водоподготовка':'Desalination / water treatment',
'Партнёрство':'Partnership',
'ЗАДАЧА':'YOUR REQUEST',
'Отправить заявку':'Send request',
'Заявки уходят на Info@technocratenergy.com через send.php.':'Requests are sent to Info@technocratenergy.com via send.php.',
'Иван Иванов':'John Smith',
'Площадь кровли, текущее потребление, сроки…':'Roof area, current consumption, timeline…',

/* --- alt-тексты главной --- */
'Солнечные панели на объекте Technocrat Energy':'Solar panels at a Technocrat Energy site',
'Опреснение морской воды':'Seawater desalination',
'Кварцевый обогреватель Yanartas':'Yanartaş quartz heater',
'Монтаж солнечных панелей':'Installing solar panels',
'Системы опреснения воды':'Water desalination systems',
'Кварцевые обогреватели Yanartas':'Yanartaş quartz heaters',

/* --- страница: солнечные станции --- */
'Солнечные электростанции — Technocrat Energy':'Solar power plants — Technocrat Energy',
'8 солнечных электростанций общей мощностью 101,6 МВт, построенных под ключ совместно с CW Energy.':'Eight solar power plants totalling 101.6 MW, built turnkey together with CW Energy.',
'Солнечные панели — модульная технология: систему собирают под конкретную нагрузку и бюджет, от крыши цеха до наземного поля. Мы проектируем, монтируем и сопровождаем объект полным циклом — от расчёта до ввода в эксплуатацию.':'Solar panels are a modular technology: the system is assembled around a specific load and budget, from a workshop roof to a ground-mounted field. We design, install and support the site through the full cycle — from calculation to commissioning.',
'Восемь электростанций суммарной мощностью 101 605,95 кВт построены совместно с CW Energy в провинциях Кайсери, Измир, Элазыг, Батман, Балыкесир, Ушак и Чанкыры.':'Eight power plants totalling 101,605.95 kW were built together with CW Energy in the provinces of Kayseri, İzmir, Elazığ, Batman, Balıkesir, Uşak and Çankırı.',
'«В партнёрстве с CW Energy мы разработали и построили ряд солнечных электростанций — от проектирования до ввода объектов в эксплуатацию.»':'“In partnership with CW Energy we have designed and built a series of solar power plants — from design through to commissioning.”',
'Мощность солнечных электростанций':'Solar power plant capacity',
'Мощность солнечных электростанций, кВт.':'Solar power plant capacity, kW.',
'кВт':'kW',
/* app.js строит подписи диаграммы, отрезая всё после запятой, — им нужны свои ключи */
'Кайсери':'Kayseri',
'Алиага':'Aliağa',
'Кованджылар':'Kovancılar',
'Козлук':'Kozluk',
'Борнова':'Bornova',
'Ушак':'Uşak',
'Чанкыры':'Çankırı',
'Кайсери, завод':'Kayseri, factory',
'Крупнейший объект компании, реализован «под ключ» на производственной площадке. Проектирование, поставка оборудования, монтаж и пусконаладка — полный цикл.':'The largest site we have delivered, built turnkey on a manufacturing plot. Design, equipment supply, installation and commissioning — the full cycle.',
'2 085 деревьев сохранено':'2,085 trees saved',
'Под ключ':'Turnkey',
'Алиага, Измир':'Aliağa, İzmir',
'Монтаж станции на крыше завода — без отчуждения земли под генерацию. Площадь кровли используется целиком, производство продолжается без остановки.':'The plant sits on the factory roof, so no land is given over to generation. The whole roof area is used and production never stops.',
'Кровельная СЭС':'Rooftop plant',
'Кованджылар, Элазыг':'Kovancılar, Elazığ',
'24 537 492 кВт·ч в год — средняя выработка 67 220 кВт·ч в сутки. Расчётная окупаемость составляет порядка 6 лет при стоимости 13,3 центов за кВт·ч.':'24,537,492 kWh a year — an average of 67,220 kWh a day. Estimated payback is around 6 years at 13.3 cents per kWh.',
'Наземная СЭС':'Ground-mounted plant',
'13,3 ¢/кВт·ч':'13.3 ¢/kWh',
'≈ 6 лет окупаемости':'≈ 6-year payback',
'Козлук, Батман':'Kozluk, Batman',
'14 487 850 кВт·ч в год — энергоснабжение около 8 178 домохозяйств. Наземная станция на отведённом земельном участке.':'14,487,850 kWh a year — enough for about 8,178 households. A ground-mounted plant on a dedicated plot.',
'8 178 домов':'8,178 homes',
'Балыкесир':'Balıkesir',
'Ежегодно предотвращает выброс 6 101 661 кг CO₂ — эквивалент сохранения 921 дерева.':'Prevents 6,101,661 kg of CO₂ every year — the equivalent of saving 921 trees.',
'921 дерево':'921 trees',
'6 101 т CO₂/год':'6,101 t CO₂/year',
'Борнова, Измир':'Bornova, İzmir',
'Кровельная станция. 5 656 694 кг CO₂ не попадут в атмосферу ежегодно — эквивалент 854 деревьев.':'A rooftop plant. 5,656,694 kg of CO₂ stay out of the atmosphere each year — the equivalent of 854 trees.',
'854 дерева':'854 trees',
'Ушак, центр':'Uşak, city centre',
'Наземная станция. 6 049 368 кг CO₂ в год — эквивалент сохранения 913 деревьев.':'A ground-mounted plant. 6,049,368 kg of CO₂ a year — the equivalent of saving 913 trees.',
'913 деревьев':'913 trees',
'Чанкыры, завод':'Çankırı, factory',
'Кровельная станция на производственной площадке. 4 061 032 кг CO₂ в год.':'A rooftop plant on a manufacturing site. 4,061,032 kg of CO₂ a year.',
'613 деревьев':'613 trees',
'Ваш объект — следующий':'Your site could be next',
'Пришлите счёт за электроэнергию и площадь кровли — вернём расчёт мощности и срока окупаемости.':'Send us an electricity bill and your roof area, and we will come back with the capacity and payback figures.',
'Запросить расчёт':'Request a calculation',
'Монтаж солнечных панелей на крыше промышленного здания':'Installing solar panels on an industrial roof',
'СЭС 22 МВт на заводе в Кайсери':'22 MW plant at the Kayseri factory',
'Кровельная СЭС в Алиаге, Измир':'Rooftop plant in Aliağa, İzmir',
'Наземная СЭС в Кованджыларе, Элазыг':'Ground-mounted plant in Kovancılar, Elazığ',
'Наземная СЭС в Козлуке, Батман':'Ground-mounted plant in Kozluk, Batman',
'СЭС в провинции Балыкесир':'Plant in Balıkesir province',
'Кровельная СЭС в Борнове, Измир':'Rooftop plant in Bornova, İzmir',
'Наземная СЭС в Ушаке':'Ground-mounted plant in Uşak',
'Кровельная СЭС на заводе в Чанкыры':'Rooftop plant at the Çankırı factory',

/* --- страница: опреснение --- */
'Опреснение и водоподготовка — Technocrat Energy':'Desalination and water treatment — Technocrat Energy',
'Обратный осмос, ультрафильтрация, многоступенчатая очистка и мобильные контейнерные комплексы — реализованные объекты Technocrat Energy.':'Reverse osmosis, ultrafiltration, multi-stage treatment and mobile container units — projects delivered by Technocrat Energy.',
'6 объектов':'6 projects',
'MED — мобильные контейнеры':'MED — mobile containers',
'Обратный осмос, ультрафильтрация, многоступенчатая очистка и мобильные контейнерные комплексы — с диспетчеризацией через SCADA и архивом показаний. Солёный ресурс превращаем в питьевую и технологическую воду.':'Reverse osmosis, ultrafiltration, multi-stage treatment and mobile container units — supervised through SCADA with a full history of readings. We turn a salt resource into drinking and process water.',
'Решения реализуются совместно с AVT Automation Engineering и TAF Teknik Arıtma — от проектирования и поставки оборудования до ввода в эксплуатацию и сервисного обслуживания.':'The solutions are delivered together with AVT Automation Engineering and TAF Teknik Arıtma — from design and equipment supply through to commissioning and service.',
'«В партнёрстве с AVT Automation Engineering и TAF Teknik Arıtma мы реализуем решения «под ключ» — от проектирования и поставки оборудования до ввода в эксплуатацию и сервиса.»':'“With AVT Automation Engineering and TAF Teknik Arıtma we deliver turnkey solutions — from design and equipment supply through to commissioning and service.”',
'энергопотребления':'energy consumption',
'МНОГОИСПАРИТЕЛЬНАЯ СИСТЕМА ОПРЕСНЕНИЯ':'MULTI-EFFECT DESALINATION SYSTEM',
'Абсорбционный тепловой насос в цикле дистилляции снижает расход энергии и температуру сброса, давая на 90% больше чистой воды при том же потреблении — и сохраняя тепловой баланс моря.':'An absorption heat pump in the distillation cycle cuts both energy use and discharge temperature, yielding 90% more clean water for the same consumption while preserving the sea’s thermal balance.',
'+90% выхода воды':'+90% water yield',
'Дистилляция':'Distillation',
'м³/ч':'m³/h',
'УЛЬТРАФИЛЬТРАЦИЯ + ОБРАТНЫЙ ОСМОС':'ULTRAFILTRATION + REVERSE OSMOSIS',
'Две линии УФ по 115 м³/ч и две линии RO по 92 м³/ч. Управление и мониторинг — IPC SCADA, с регистрацией исторических данных и построением графиков.':'Two UF lines at 115 m³/h and two RO lines at 92 m³/h. Control and monitoring run on IPC SCADA, with historical logging and charting.',
'2 + 2 установки':'2 + 2 units',
'МОБИЛЬНЫЕ КОНТЕЙНЕРНЫЕ КОМПЛЕКСЫ':'MOBILE CONTAINER UNITS',
'Мультимедийный фильтр и двухступенчатый RO в одном контейнере, электродеионизация для сверхчистой воды — во втором, вентилируемое дозирование реагентов — в третьем. Теплоизоляция, пожарная сигнализация, кондиционирование.':'A multimedia filter and two-stage RO in the first container, electrodeionisation for ultrapure water in the second, and ventilated chemical dosing in the third. Insulated, with fire alarms and air conditioning.',
'3 контейнера':'3 containers',
'м³/сутки':'m³/day',
'УЛЬТРАФИЛЬТРАЦИЯ, В РАБОТЕ С 2014 ГОДА':'ULTRAFILTRATION, RUNNING SINCE 2014',
'250 м³/ч предочистки перед обратным осмосом для автомобильного завода. Фильтрация 0,1 мкм: взвешенные частицы, железо, марганец, органика. Показатели держатся на уровне проекта 2014 года.':'250 m³/h of pre-treatment ahead of reverse osmosis for a car plant. Filtration down to 0.1 µm: suspended solids, iron, manganese and organics. Performance still matches the 2014 design figures.',
'11 лет непрерывной работы':'11 years of continuous operation',
'УФ + RO ДЛЯ ПИЩЕВОГО ПРОИЗВОДСТВА':'UF + RO FOR FOOD PRODUCTION',
'Речная вода → многослойный фильтр, модули ZW1500, активированный уголь → RO 80 м³/ч с КПД 75%. Проводимость на выходе ниже 50 мкСм.':'River water → multilayer filter, ZW1500 modules, activated carbon → RO at 80 m³/h with 75% recovery. Outlet conductivity below 50 µS.',
'< 50 мкСм':'< 50 µS',
'МНОГОСТУПЕНЧАТАЯ ФИЛЬТРАЦИЯ':'MULTI-STAGE FILTRATION',
'Железо-марганцевые фильтры 135 м³/ч работают 24/7 с 2013 года. Произведено 11 826 000 м³ воды по стандарту TS266 из артезианского источника.':'Iron and manganese filters rated at 135 m³/h have run 24/7 since 2013, producing 11,826,000 m³ of water to the TS266 standard from an artesian source.',
'12 лет в работе':'12 years in service',
'Инженер контролирует мембранные установки обратного осмоса':'An engineer checking the reverse osmosis membrane units',
'Многоиспарительная система опреснения':'Multi-effect desalination system',
'Установки ультрафильтрации и обратного осмоса':'Ultrafiltration and reverse osmosis units',
'Мобильный контейнерный комплекс водоочистки':'Mobile container water treatment unit',
'Система ультрафильтрации 250 м³/ч':'250 m³/h ultrafiltration system',
'Система обратного осмоса для пищевого производства':'Reverse osmosis system for food production',
'Железо-марганцевые фильтры многоступенчатой очистки':'Iron and manganese multi-stage filters',

/* --- страница: обогреватели --- */
'Кварцевые обогреватели Yanartas — Technocrat Energy':'Yanartaş quartz heaters — Technocrat Energy',
'Производство кварцевых обогревателей Yanartas: 25 лет ресурса, КПД выше 98%, 8 этапов контроля качества.':'Yanartaş quartz heater manufacturing: a 25-year service life, over 98% efficiency and eight quality control stages.',
'ресурс 25 лет':'25-year service life',
'Производственный альянс с YANARTAS: наша разработка и дизайн — промышленные мощности партнёра. Многоуровневый контроль качества на каждом из восьми этапов производства.':'A manufacturing alliance with YANARTAŞ: our engineering and design, our partner’s industrial capacity. Quality is checked at several levels across all eight production stages.',
'Кварцевые обогреватели не сушат воздух, работают бесшумно и рассчитаны на 25 лет эксплуатации. Нагревательный элемент не контактирует с внешней средой, поэтому не деградирует — гарантия 5 лет.':'Quartz heaters do not dry the air, run silently and are built for 25 years of service. The heating element never touches the outside environment, so it does not degrade — backed by a 5-year warranty.',
'Технология, которая перестала быть дорогой':'A technology that is no longer expensive',
'Хромоникелевый нагревательный элемент высокого удельного сопротивления, зигзагообразная укладка, КПД выше 98%. Монолитная панель даёт равномерный тепловой поток.':'A high-resistivity chrome-nickel heating element laid in a zigzag, with efficiency above 98%. The monolithic panel gives an even heat flow.',
'Здоровый микроклимат':'A healthy indoor climate',
'Не сушат воздух и работают бесшумно. Инфракрасный обогрев без конвекции — пыль не поднимается.':'They do not dry the air and run silently. Infrared heating without convection means dust is not stirred up.',
'Выносливая конструкция':'A durable build',
'Акцент на долговечности основных компонентов. Алюминиевая рамка, кварцевый монолит, защищённый ТЭН.':'Built around long-lasting core components: an aluminium frame, a quartz monolith and a protected heating element.',
'25 лет службы':'25 years of service',
'ТЭН не контактирует с внешней средой, поэтому не деградирует. Назначенный ресурс превышает 25 лет.':'The heating element never touches the outside environment, so it does not degrade. Its rated service life exceeds 25 years.',
'Гарантия 5 лет':'5-year warranty',
'Прямая ответственность производителя за изделие. Сервис и замена — без посредников.':'The manufacturer answers for the product directly. Service and replacement come without intermediaries.',
'КПД выше 98%':'Efficiency above 98%',
'Хромоникелевый элемент высокого удельного сопротивления, зигзагообразная укладка для равномерного теплового потока.':'A high-resistivity chrome-nickel element, laid in a zigzag for an even heat flow.',
'Доступность':'Affordability',
'Собственное производство и прямые поставки позволяют удерживать стоимость на уровне, доступном для массового рынка.':'Making them ourselves and supplying them directly keeps the price within reach of the mass market.',
'Нагревательный элемент':'The heating element',
'Жаропрочный хромоникелевый элемент высокого удельного сопротивления, КПД выше 98%. Зигзагообразная укладка даёт равномерный тепловой поток по всей монолитной панели. ТЭН не контактирует с внешней средой — назначенный ресурс превышает 25 лет.':'A heat-resistant, high-resistivity chrome-nickel element with efficiency above 98%. The zigzag layout gives an even heat flow across the whole monolithic panel. The element never touches the outside environment, so its rated service life exceeds 25 years.',
'Производственная площадка':'The production site',
'Сверхсовременное оснащение, квалифицированный персонал и многоуровневая система контроля. Модельный ряд обновляется вслед за мировым рынком теплового оборудования и соответствует международным стандартам.':'State-of-the-art equipment, skilled staff and a multi-level inspection system. The range is updated in step with the global heating market and meets international standards.',
'Технологические этапы производства':'Production stages',
'Подготовка сырья: отбор кварцевого песка и связующих компонентов':'Raw material preparation: selecting the quartz sand and binders',
'Подготовка массы: точная рецептура смеси для заданных теплотехнических характеристик':'Mix preparation: a precise recipe for the required thermal properties',
'Изготовление алюминиевой рамки: каркас, определяющий размер и жёсткость панели':'Aluminium frame production: the structure that sets the panel’s size and rigidity',
'Формовка и сушка: отливка монолита с закладкой ТЭН, сушка в течение 4 суток':'Moulding and drying: casting the monolith around the element, then drying for four days',
'Калибровка и шлифовка: точная обработка поверхности до заданных допусков':'Calibration and grinding: machining the surface to the required tolerances',
'Лазерная резка: финальная подгонка габаритов и монтажных отверстий':'Laser cutting: final sizing and mounting holes',
'Контроль качества: проверка электрических параметров, геометрии и внешнего вида':'Quality control: checking electrical parameters, geometry and finish',
'Упаковка: защитная тара для транспортировки без повреждений':'Packing: protective crating for damage-free transport',
'Кварцевый обогреватель Yanartas в интерьере':'A Yanartaş quartz heater in a room',
'Хромоникелевый нагревательный элемент зигзагообразной укладки':'Chrome-nickel heating element in a zigzag layout',
'Цех производства кварцевых обогревателей':'The quartz heater production hall',
'Линия производства кварцевых обогревателей Yanartas':'The Yanartaş quartz heater production line',
/* --- видео и блог --- */
'Смотрите нас в деле':'Watch us in action',
'Как мы реализуем проекты — от проектирования до запуска объекта.':'How we deliver projects — from design to commissioning.',
'Новости и публикации':'News & publications',
'Последние проекты, события и материалы о возобновляемой энергетике.':'Latest projects, events and materials on renewable energy.',
'Запуск солнечной электростанции в Кайсери':'Solar power plant launch in Kayseri',
'Новая установка опреснения воды в Алиага':'New water desalination plant in Aliağa',
'Кварцевые обогреватели: итоги года':'Quartz heaters: year in review',
'Читать далее':'Read more'
},

tr: {
/* --- navigasyon ve alt bilgi --- */
'Направления':'Çözümler',
'Солнечные станции':'Güneş santralleri',
'Опреснение':'Su arıtma',
'Обогреватели':'Isıtıcılar',
'Партнёры':'İş ortakları',
'Контакты':'İletişim',
'Меню':'Menü',
'Все направления':'Tüm çözümler',
'Международная энергетическая компания: решения для отопления, солнечные энергетические системы и водная инфраструктура.':'Uluslararası bir enerji şirketi: ısıtma çözümleri, güneş enerjisi sistemleri ve su altyapısı.',
'© 2026 TECHNOCRAT ENERGY LLC. Все права защищены.':'© 2026 TECHNOCRAT ENERGY LLC. Tüm hakları saklıdır.',
'Анталья, Турция · Сакраменто, США':'Antalya, Türkiye · Sacramento, ABD',

/* --- ana sayfa: giriş --- */
'Technocrat Energy — энергетика, производство, инфраструктура':'Technocrat Energy — enerji, üretim, altyapı',
'Солнечные электростанции под ключ, опреснение морской воды, производство кварцевых обогревателей. Более 101 МВт введённых мощностей.':'Anahtar teslim güneş enerji santralleri, deniz suyu arıtma ve kuvars ısıtıcı üretimi. 101 MW’ın üzerinde devreye alınmış güç.',
'Энергетика':'Enerji',
'Производство':'Üretim',
'Инфраструктура':'Altyapı',
'Проектируем, строим и обслуживаем солнечные электростанции, системы опреснения и водоподготовки, производим кварцевые обогреватели. Полный цикл — от расчёта до ввода объекта в эксплуатацию.':'Güneş enerji santralleri ile deniz suyu arıtma ve su hazırlama sistemleri tasarlıyor, kuruyor ve işletiyoruz; kuvars ısıtıcı üretiyoruz. Hesaptan devreye almaya kadar eksiksiz bir döngü.',
'Рассчитать проект':'Hesap talep edin',
'Реализованные объекты':'Tamamlanan projeler',

/* --- ana sayfa: çözümler --- */
'Три направления, один подход — под ключ':'Üç alan, tek yaklaşım — anahtar teslim',
'Мы не перепродаём оборудование. Мы считаем, проектируем, монтируем и сопровождаем объект весь срок его службы.':'Ekipman satmakla yetinmiyoruz. Hesaplıyor, tasarlıyor, kuruyor ve tesisi ömrü boyunca destekliyoruz.',
'Солнечные электростанции':'Güneş enerji santralleri',
'Экономия на электроэнергии с первого месяца':'İlk aydan itibaren elektrik tasarrufu',
'Энергонезависимость и надёжность снабжения':'Enerji bağımsızlığı ve güvenilir besleme',
'Окупаемость — порядка 6 лет':'Yaklaşık 6 yılda geri ödeme',
'Смотреть объекты':'Projeleri görün',
'Опреснение и водоподготовка':'Deniz suyu arıtma ve su hazırlama',
'Доступ к неиссякаемому источнику воды':'Tükenmeyen bir su kaynağına erişim',
'Снижение нагрузки на природные источники':'Doğal kaynaklar üzerindeki yükü azaltır',
'Стабильное качество: обратный осмос + SCADA':'İstikrarlı kalite: ters ozmoz + SCADA',
'Кварцевые обогреватели':'Kuvars ısıtıcılar',
'Не сушат воздух, работают бесшумно':'Havayı kurutmaz, sessiz çalışır',
'Ресурс 25 лет, гарантия 5 лет':'25 yıl ömür, 5 yıl garanti',
'КПД нагревательного элемента выше 98%':'Isıtıcı elemanda %98’in üzerinde verim',
'Смотреть производство':'Üretimi görün',

/* --- ana sayfa: bölümler --- */
'Солнечные':'Güneş',
'электростанции':'enerji santralleri',
'101,6 МВт':'101,6 MW',
'введённой мощности':'devreye alınmış güç',
'8 солнечных электростанций общей мощностью 101,6 МВт — построены под ключ совместно с CW Energy. Полный цикл: проектирование, поставка оборудования, монтаж и подключение к сети.':'CW Energy ile birlikte anahtar teslim kurulan, toplam 101,6 MW gücünde sekiz güneş enerji santrali. Tasarım, ekipman tedariki, montaj ve şebeke bağlantısıyla eksiksiz bir döngü.',
'и водоподготовка':'ve su hazırlama',
'Чистая вода':'Sanayi için',
'для промышленности':'temiz su',
'Обратный осмос, ультрафильтрация и мобильные контейнерные комплексы — от опреснения морской воды до многоступенчатой очистки для промышленных объектов. Совместные решения с AVT Automation и TAF Teknik Arıtma.':'Ters ozmoz, ultrafiltrasyon ve mobil konteyner üniteleri: deniz suyu arıtmadan sanayi tesisleri için çok kademeli arıtmaya kadar. AVT Automation ve TAF Teknik Arıtma ile ortak çözümler.',
'Кварцевые':'Kuvars',
'обогреватели':'ısıtıcılar',
'Технология':'Konforlu ısının',
'комфортного тепла':'teknolojisi',
'Кварцевые обогреватели Yanartas: КПД выше 98%, ресурс более 25 лет, бесшумная работа без осушения воздуха. Собственная разработка и производственный альянс с YANARTAS.':'Yanartaş kuvars ısıtıcılar: %98’in üzerinde verim, 25 yılı aşan ömür, havayı kurutmadan sessiz çalışma. Kendi tasarımımız, YANARTAŞ ile üretim iş birliğiyle hayata geçiyor.',

/* --- ana sayfa: iş ortakları --- */
'Работаем с теми, кто отвечает за результат':'Sonucun arkasında duranlarla çalışıyoruz',
'Долгосрочные отношения с компаниями разного масштаба — от локальных поставщиков до международных корпораций. Это позволяет собирать комплексные решения и быстро адаптироваться к изменениям рынка.':'Yerel tedarikçilerden uluslararası şirketlere kadar her ölçekten firmayla uzun soluklu ilişkiler. Bu sayede bütünsel çözümler kuruyor ve pazardaki değişime hızla uyum sağlıyoruz.',
'Инжиниринг и автоматизация':'Mühendislik ve otomasyon',
'Водоподготовка':'Su arıtma',
'Производство обогревателей':'Isıtıcı üretimi',
'Промышленное строительство':'Endüstriyel yapı',
'Заинтересованы в партнёрстве или спонсорстве?':'İş birliği veya sponsorlukla ilgileniyor musunuz?',
'Напишите нам':'Bize yazın',

/* --- ana sayfa: iletişim ve form --- */
'Расскажите о задаче — вернёмся с расчётом':'Projenizi anlatın — hesapla birlikte dönelim',
'Для поддержания взаимовыгодного диалога и обмена актуальной информацией свяжитесь с нами любым удобным способом.':'Karşılıklı yarar sağlayan bir diyaloğu ve güncel bilgi akışını sürdürmek için bize dilediğiniz yoldan ulaşın.',
'ГОЛОВНОЙ ОФИС':'MERKEZ OFİS',
'Альтынкум Мах., 459 ск., Варол 6, кв. 9, внутр. дверь 5':'Altınkum Mah., 459 Sk., Varol 6, Daire 9, İç Kapı No 5',
'Коньяалты / Анталья, Турция':'Konyaaltı / Antalya, Türkiye',
'ДОЧЕРНЯЯ КОМПАНИЯ':'BAĞLI ŞİRKET',
'Сакраменто, Калифорния 95825, США':'Sacramento, Kaliforniya 95825, ABD',
'ВАШЕ ИМЯ':'ADINIZ',
'ТЕЛЕФОН ИЛИ E-MAIL':'TELEFON VEYA E-POSTA',
'НАПРАВЛЕНИЕ':'KONU',
'Солнечная электростанция':'Güneş enerji santrali',
'Опреснение / водоподготовка':'Su arıtma / su hazırlama',
'Партнёрство':'İş birliği',
'ЗАДАЧА':'TALEBİNİZ',
'Отправить заявку':'Talebi gönder',
'Заявки уходят на Info@technocratenergy.com через send.php.':'Talepler send.php üzerinden Info@technocratenergy.com adresine iletilir.',
'Иван Иванов':'Ahmet Yılmaz',
'Площадь кровли, текущее потребление, сроки…':'Çatı alanı, mevcut tüketim, zaman planı…',

/* --- ana sayfa: alt metinler --- */
'Солнечные панели на объекте Technocrat Energy':'Technocrat Energy sahasında güneş panelleri',
'Опреснение морской воды':'Deniz suyu arıtma',
'Кварцевый обогреватель Yanartas':'Yanartaş kuvars ısıtıcı',
'Монтаж солнечных панелей':'Güneş paneli montajı',
'Системы опреснения воды':'Su arıtma sistemleri',
'Кварцевые обогреватели Yanartas':'Yanartaş kuvars ısıtıcılar',

/* --- sayfa: güneş santralleri --- */
'Солнечные электростанции — Technocrat Energy':'Güneş enerji santralleri — Technocrat Energy',
'8 солнечных электростанций общей мощностью 101,6 МВт, построенных под ключ совместно с CW Energy.':'CW Energy ile anahtar teslim kurulan, toplam 101,6 MW gücünde sekiz güneş enerji santrali.',
'Солнечные панели — модульная технология: систему собирают под конкретную нагрузку и бюджет, от крыши цеха до наземного поля. Мы проектируем, монтируем и сопровождаем объект полным циклом — от расчёта до ввода в эксплуатацию.':'Güneş panelleri modüler bir teknolojidir: sistem, fabrika çatısından arazi sahasına kadar belirli bir yüke ve bütçeye göre kurulur. Tesisi hesaptan devreye almaya kadar eksiksiz bir döngüyle tasarlıyor, kuruyor ve destekliyoruz.',
'Восемь электростанций суммарной мощностью 101 605,95 кВт построены совместно с CW Energy в провинциях Кайсери, Измир, Элазыг, Батман, Балыкесир, Ушак и Чанкыры.':'Toplam 101.605,95 kW gücündeki sekiz santral, CW Energy ile birlikte Kayseri, İzmir, Elazığ, Batman, Balıkesir, Uşak ve Çankırı illerinde kuruldu.',
'«В партнёрстве с CW Energy мы разработали и построили ряд солнечных электростанций — от проектирования до ввода объектов в эксплуатацию.»':'“CW Energy ile iş birliği içinde, tasarımdan devreye almaya kadar bir dizi güneş enerji santrali geliştirdik ve kurduk.”',
'Мощность солнечных электростанций':'Güneş enerji santrallerinin gücü',
'Мощность солнечных электростанций, кВт.':'Güneş enerji santrallerinin gücü, kW.',
'кВт':'kW',
/* app.js grafik etiketlerini virgülden keserek üretiyor, ayrı anahtar gerekiyor */
'Кайсери':'Kayseri',
'Алиага':'Aliağa',
'Кованджылар':'Kovancılar',
'Козлук':'Kozluk',
'Борнова':'Bornova',
'Ушак':'Uşak',
'Чанкыры':'Çankırı',
'Кайсери, завод':'Kayseri, fabrika',
'Крупнейший объект компании, реализован «под ключ» на производственной площадке. Проектирование, поставка оборудования, монтаж и пусконаладка — полный цикл.':'Şirketin en büyük projesi; üretim sahasında anahtar teslim hayata geçirildi. Tasarım, ekipman tedariki, montaj ve devreye alma ile eksiksiz bir döngü.',
'2 085 деревьев сохранено':'2.085 ağaç korundu',
'Под ключ':'Anahtar teslim',
'Алиага, Измир':'Aliağa, İzmir',
'Монтаж станции на крыше завода — без отчуждения земли под генерацию. Площадь кровли используется целиком, производство продолжается без остановки.':'Santral fabrika çatısına kuruldu; üretim için arazi ayrılmadı. Çatı alanı bütünüyle değerlendirildi, üretim hiç durmadı.',
'Кровельная СЭС':'Çatı santrali',
'Кованджылар, Элазыг':'Kovancılar, Elazığ',
'24 537 492 кВт·ч в год — средняя выработка 67 220 кВт·ч в сутки. Расчётная окупаемость составляет порядка 6 лет при стоимости 13,3 центов за кВт·ч.':'Yılda 24.537.492 kWh — günde ortalama 67.220 kWh üretim. kWh başına 13,3 sent üzerinden hesaplanan geri ödeme süresi yaklaşık 6 yıl.',
'Наземная СЭС':'Arazi santrali',
'13,3 ¢/кВт·ч':'13,3 ¢/kWh',
'≈ 6 лет окупаемости':'≈ 6 yılda geri ödeme',
'Козлук, Батман':'Kozluk, Batman',
'14 487 850 кВт·ч в год — энергоснабжение около 8 178 домохозяйств. Наземная станция на отведённом земельном участке.':'Yılda 14.487.850 kWh — yaklaşık 8.178 haneye yetecek enerji. Tahsis edilmiş bir arazi üzerinde kurulu santral.',
'8 178 домов':'8.178 hane',
'Балыкесир':'Balıkesir',
'Ежегодно предотвращает выброс 6 101 661 кг CO₂ — эквивалент сохранения 921 дерева.':'Her yıl 6.101.661 kg CO₂ salımını önlüyor — 921 ağacın korunmasına denk.',
'921 дерево':'921 ağaç',
'6 101 т CO₂/год':'6.101 t CO₂/yıl',
'Борнова, Измир':'Bornova, İzmir',
'Кровельная станция. 5 656 694 кг CO₂ не попадут в атмосферу ежегодно — эквивалент 854 деревьев.':'Çatı santrali. Yılda 5.656.694 kg CO₂ atmosfere karışmıyor — 854 ağaca denk.',
'854 дерева':'854 ağaç',
'Ушак, центр':'Uşak, merkez',
'Наземная станция. 6 049 368 кг CO₂ в год — эквивалент сохранения 913 деревьев.':'Arazi santrali. Yılda 6.049.368 kg CO₂ — 913 ağacın korunmasına denk.',
'913 деревьев':'913 ağaç',
'Чанкыры, завод':'Çankırı, fabrika',
'Кровельная станция на производственной площадке. 4 061 032 кг CO₂ в год.':'Üretim sahasında çatı santrali. Yılda 4.061.032 kg CO₂.',
'613 деревьев':'613 ağaç',
'Ваш объект — следующий':'Sıradaki tesis sizinki olabilir',
'Пришлите счёт за электроэнергию и площадь кровли — вернём расчёт мощности и срока окупаемости.':'Elektrik faturanızı ve çatı alanınızı gönderin; güç ve geri ödeme hesabıyla size dönelim.',
'Запросить расчёт':'Hesap talep edin',
'Монтаж солнечных панелей на крыше промышленного здания':'Endüstriyel bir çatıda güneş paneli montajı',
'СЭС 22 МВт на заводе в Кайсери':'Kayseri fabrikasında 22 MW santral',
'Кровельная СЭС в Алиаге, Измир':'Aliağa, İzmir’de çatı santrali',
'Наземная СЭС в Кованджыларе, Элазыг':'Kovancılar, Elazığ’da arazi santrali',
'Наземная СЭС в Козлуке, Батман':'Kozluk, Batman’da arazi santrali',
'СЭС в провинции Балыкесир':'Balıkesir ilinde santral',
'Кровельная СЭС в Борнове, Измир':'Bornova, İzmir’de çatı santrali',
'Наземная СЭС в Ушаке':'Uşak’ta arazi santrali',
'Кровельная СЭС на заводе в Чанкыры':'Çankırı fabrikasında çatı santrali',

/* --- sayfa: su arıtma --- */
'Опреснение и водоподготовка — Technocrat Energy':'Deniz suyu arıtma ve su hazırlama — Technocrat Energy',
'Обратный осмос, ультрафильтрация, многоступенчатая очистка и мобильные контейнерные комплексы — реализованные объекты Technocrat Energy.':'Ters ozmoz, ultrafiltrasyon, çok kademeli arıtma ve mobil konteyner üniteleri — Technocrat Energy’nin tamamladığı projeler.',
'6 объектов':'6 proje',
'MED — мобильные контейнеры':'MED — mobil konteynerler',
'Обратный осмос, ультрафильтрация, многоступенчатая очистка и мобильные контейнерные комплексы — с диспетчеризацией через SCADA и архивом показаний. Солёный ресурс превращаем в питьевую и технологическую воду.':'Ters ozmoz, ultrafiltrasyon, çok kademeli arıtma ve mobil konteyner üniteleri; SCADA üzerinden izleme ve ölçüm arşiviyle birlikte. Tuzlu kaynağı içme ve proses suyuna dönüştürüyoruz.',
'Решения реализуются совместно с AVT Automation Engineering и TAF Teknik Arıtma — от проектирования и поставки оборудования до ввода в эксплуатацию и сервисного обслуживания.':'Çözümler AVT Automation Engineering ve TAF Teknik Arıtma ile birlikte hayata geçiriliyor: tasarım ve ekipman tedarikinden devreye alma ve servise kadar.',
'«В партнёрстве с AVT Automation Engineering и TAF Teknik Arıtma мы реализуем решения «под ключ» — от проектирования и поставки оборудования до ввода в эксплуатацию и сервиса.»':'“AVT Automation Engineering ve TAF Teknik Arıtma ile anahtar teslim çözümler sunuyoruz: tasarım ve ekipman tedarikinden devreye alma ve servise kadar.”',
'энергопотребления':'enerji tüketimi',
'МНОГОИСПАРИТЕЛЬНАЯ СИСТЕМА ОПРЕСНЕНИЯ':'ÇOK ETKİLİ DAMITMA SİSTEMİ',
'Абсорбционный тепловой насос в цикле дистилляции снижает расход энергии и температуру сброса, давая на 90% больше чистой воды при том же потреблении — и сохраняя тепловой баланс моря.':'Damıtma çevrimindeki absorpsiyonlu ısı pompası hem enerji tüketimini hem de deşarj sıcaklığını düşürüyor; aynı tüketimle %90 daha fazla temiz su veriyor ve denizin ısı dengesini koruyor.',
'+90% выхода воды':'%90 daha fazla su',
'Дистилляция':'Damıtma',
'м³/ч':'m³/sa',
'УЛЬТРАФИЛЬТРАЦИЯ + ОБРАТНЫЙ ОСМОС':'ULTRAFİLTRASYON + TERS OZMOZ',
'Две линии УФ по 115 м³/ч и две линии RO по 92 м³/ч. Управление и мониторинг — IPC SCADA, с регистрацией исторических данных и построением графиков.':'115 m³/sa kapasiteli iki UF hattı ve 92 m³/sa kapasiteli iki RO hattı. Kontrol ve izleme, geçmiş veri kaydı ve grafik oluşturma özellikleriyle IPC SCADA üzerinden yapılıyor.',
'2 + 2 установки':'2 + 2 ünite',
'МОБИЛЬНЫЕ КОНТЕЙНЕРНЫЕ КОМПЛЕКСЫ':'MOBİL KONTEYNER ÜNİTELERİ',
'Мультимедийный фильтр и двухступенчатый RO в одном контейнере, электродеионизация для сверхчистой воды — во втором, вентилируемое дозирование реагентов — в третьем. Теплоизоляция, пожарная сигнализация, кондиционирование.':'İlk konteynerde multimedya filtresi ve iki kademeli RO, ikincisinde ultra saf su için elektrodeiyonizasyon, üçüncüsünde havalandırmalı kimyasal dozajlama. Isı yalıtımı, yangın alarmı ve iklimlendirme ile birlikte.',
'3 контейнера':'3 konteyner',
'м³/сутки':'m³/gün',
'УЛЬТРАФИЛЬТРАЦИЯ, В РАБОТЕ С 2014 ГОДА':'ULTRAFİLTRASYON, 2014’TEN BERİ ÇALIŞIYOR',
'250 м³/ч предочистки перед обратным осмосом для автомобильного завода. Фильтрация 0,1 мкм: взвешенные частицы, железо, марганец, органика. Показатели держатся на уровне проекта 2014 года.':'Bir otomobil fabrikası için ters ozmoz öncesinde 250 m³/sa ön arıtma. 0,1 µm filtrasyon: askıda katı madde, demir, manganez ve organik maddeler. Değerler 2014 tasarımındaki seviyesini koruyor.',
'11 лет непрерывной работы':'11 yıl kesintisiz çalışma',
'УФ + RO ДЛЯ ПИЩЕВОГО ПРОИЗВОДСТВА':'GIDA ÜRETİMİ İÇİN UF + RO',
'Речная вода → многослойный фильтр, модули ZW1500, активированный уголь → RO 80 м³/ч с КПД 75%. Проводимость на выходе ниже 50 мкСм.':'Nehir suyu → çok katmanlı filtre, ZW1500 modülleri, aktif karbon → %75 verimle 80 m³/sa RO. Çıkış iletkenliği 50 µS’in altında.',
'< 50 мкСм':'< 50 µS',
'МНОГОСТУПЕНЧАТАЯ ФИЛЬТРАЦИЯ':'ÇOK KADEMELİ FİLTRASYON',
'Железо-марганцевые фильтры 135 м³/ч работают 24/7 с 2013 года. Произведено 11 826 000 м³ воды по стандарту TS266 из артезианского источника.':'135 m³/sa kapasiteli demir-manganez filtreleri 2013’ten beri 7/24 çalışıyor. Artezyen kaynağından TS266 standardına uygun 11.826.000 m³ su üretildi.',
'12 лет в работе':'12 yıldır hizmette',
'Инженер контролирует мембранные установки обратного осмоса':'Bir mühendis ters ozmoz membran ünitelerini kontrol ediyor',
'Многоиспарительная система опреснения':'Çok etkili damıtma sistemi',
'Установки ультрафильтрации и обратного осмоса':'Ultrafiltrasyon ve ters ozmoz üniteleri',
'Мобильный контейнерный комплекс водоочистки':'Mobil konteyner su arıtma ünitesi',
'Система ультрафильтрации 250 м³/ч':'250 m³/sa ultrafiltrasyon sistemi',
'Система обратного осмоса для пищевого производства':'Gıda üretimi için ters ozmoz sistemi',
'Железо-марганцевые фильтры многоступенчатой очистки':'Çok kademeli arıtmanın demir-manganez filtreleri',

/* --- sayfa: ısıtıcılar --- */
'Кварцевые обогреватели Yanartas — Technocrat Energy':'Yanartaş kuvars ısıtıcılar — Technocrat Energy',
'Производство кварцевых обогревателей Yanartas: 25 лет ресурса, КПД выше 98%, 8 этапов контроля качества.':'Yanartaş kuvars ısıtıcı üretimi: 25 yıl ömür, %98’in üzerinde verim, sekiz aşamalı kalite kontrolü.',
'ресурс 25 лет':'25 yıl ömür',
'Производственный альянс с YANARTAS: наша разработка и дизайн — промышленные мощности партнёра. Многоуровневый контроль качества на каждом из восьми этапов производства.':'YANARTAŞ ile üretim iş birliği: mühendislik ve tasarım bizden, endüstriyel kapasite iş ortağımızdan. Sekiz üretim aşamasının her birinde çok kademeli kalite kontrolü.',
'Кварцевые обогреватели не сушат воздух, работают бесшумно и рассчитаны на 25 лет эксплуатации. Нагревательный элемент не контактирует с внешней средой, поэтому не деградирует — гарантия 5 лет.':'Kuvars ısıtıcılar havayı kurutmaz, sessiz çalışır ve 25 yıllık kullanım için tasarlanmıştır. Isıtıcı eleman dış ortamla temas etmediği için bozulmaz — 5 yıl garantilidir.',
'Технология, которая перестала быть дорогой':'Artık pahalı olmayan bir teknoloji',
'Хромоникелевый нагревательный элемент высокого удельного сопротивления, зигзагообразная укладка, КПД выше 98%. Монолитная панель даёт равномерный тепловой поток.':'Zikzak biçiminde yerleştirilmiş, yüksek özdirençli krom-nikel ısıtıcı eleman ve %98’in üzerinde verim. Monolitik panel ısıyı eşit dağıtır.',
'Здоровый микроклимат':'Sağlıklı bir iç ortam',
'Не сушат воздух и работают бесшумно. Инфракрасный обогрев без конвекции — пыль не поднимается.':'Havayı kurutmaz ve sessiz çalışır. Konveksiyonsuz kızılötesi ısıtma sayesinde toz havalanmaz.',
'Выносливая конструкция':'Dayanıklı bir yapı',
'Акцент на долговечности основных компонентов. Алюминиевая рамка, кварцевый монолит, защищённый ТЭН.':'Ana bileşenlerin uzun ömürlü olmasına odaklanıldı: alüminyum çerçeve, kuvars monolit ve korumalı ısıtıcı eleman.',
'25 лет службы':'25 yıl hizmet ömrü',
'ТЭН не контактирует с внешней средой, поэтому не деградирует. Назначенный ресурс превышает 25 лет.':'Isıtıcı eleman dış ortamla temas etmediği için bozulmaz. Öngörülen ömrü 25 yılı aşıyor.',
'Гарантия 5 лет':'5 yıl garanti',
'Прямая ответственность производителя за изделие. Сервис и замена — без посредников.':'Üretici ürünün arkasında doğrudan duruyor. Servis ve değişim aracısız yapılıyor.',
'КПД выше 98%':'%98’in üzerinde verim',
'Хромоникелевый элемент высокого удельного сопротивления, зигзагообразная укладка для равномерного теплового потока.':'Yüksek özdirençli krom-nikel eleman, ısıyı eşit dağıtmak için zikzak biçiminde yerleştirildi.',
'Доступность':'Erişilebilir fiyat',
'Собственное производство и прямые поставки позволяют удерживать стоимость на уровне, доступном для массового рынка.':'Kendi üretimimiz ve doğrudan tedarik, fiyatı geniş kitlelerin erişebileceği bir düzeyde tutuyor.',
'Нагревательный элемент':'Isıtıcı eleman',
'Жаропрочный хромоникелевый элемент высокого удельного сопротивления, КПД выше 98%. Зигзагообразная укладка даёт равномерный тепловой поток по всей монолитной панели. ТЭН не контактирует с внешней средой — назначенный ресурс превышает 25 лет.':'Isıya dayanıklı, yüksek özdirençli krom-nikel eleman ve %98’in üzerinde verim. Zikzak yerleşim, monolitik panelin tamamında eşit bir ısı akışı sağlar. Eleman dış ortamla temas etmediği için öngörülen ömrü 25 yılı aşar.',
'Производственная площадка':'Üretim tesisi',
'Сверхсовременное оснащение, квалифицированный персонал и многоуровневая система контроля. Модельный ряд обновляется вслед за мировым рынком теплового оборудования и соответствует международным стандартам.':'Çok modern donanım, nitelikli personel ve çok kademeli bir denetim sistemi. Ürün gamı, dünya ısıtma pazarıyla birlikte yenileniyor ve uluslararası standartlara uyuyor.',
'Технологические этапы производства':'Üretim aşamaları',
'Подготовка сырья: отбор кварцевого песка и связующих компонентов':'Hammadde hazırlığı: kuvars kumu ve bağlayıcıların seçimi',
'Подготовка массы: точная рецептура смеси для заданных теплотехнических характеристик':'Karışım hazırlığı: istenen ısıl özellikler için hassas reçete',
'Изготовление алюминиевой рамки: каркас, определяющий размер и жёсткость панели':'Alüminyum çerçeve üretimi: panelin ölçüsünü ve rijitliğini belirleyen yapı',
'Формовка и сушка: отливка монолита с закладкой ТЭН, сушка в течение 4 суток':'Kalıplama ve kurutma: elemanın gömüldüğü monolitin dökümü ve dört gün kurutma',
'Калибровка и шлифовка: точная обработка поверхности до заданных допусков':'Kalibrasyon ve taşlama: yüzeyin istenen toleranslara göre işlenmesi',
'Лазерная резка: финальная подгонка габаритов и монтажных отверстий':'Lazer kesim: son ölçülendirme ve montaj delikleri',
'Контроль качества: проверка электрических параметров, геометрии и внешнего вида':'Kalite kontrolü: elektriksel değerlerin, geometrinin ve görünümün denetimi',
'Упаковка: защитная тара для транспортировки без повреждений':'Paketleme: hasarsız taşıma için koruyucu ambalaj',
'Кварцевый обогреватель Yanartas в интерьере':'İç mekânda Yanartaş kuvars ısıtıcı',
'Хромоникелевый нагревательный элемент зигзагообразной укладки':'Zikzak yerleşimli krom-nikel ısıtıcı eleman',
'Цех производства кварцевых обогревателей':'Kuvars ısıtıcı üretim salonu',
'Линия производства кварцевых обогревателей Yanartas':'Yanartaş kuvars ısıtıcı üretim hattı',
/* --- video ve blog --- */
'Смотрите нас в деле':'Bizi iş başında izleyin',
'Как мы реализуем проекты — от проектирования до запуска объекта.':'Projeleri nasıl hayata geçiriyoruz — tasarımdan devreye almaya kadar.',
'Новости и публикации':'Haberler ve yayınlar',
'Последние проекты, события и материалы о возобновляемой энергетике.':'Yenilenebilir enerji alanındaki son projeler, etkinlikler ve materyaller.',
'Запуск солнечной электростанции в Кайсери':'Kayseri\'de güneş enerji santrali devreye alındı',
'Новая установка опреснения воды в Алиага':'Aliağa\'da yeni su arıtma tesisi',
'Кварцевые обогреватели: итоги года':'Kuvars ısıtıcılar: yılın özeti',
'Читать далее':'Devamını oku'
}
};

var ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
var SKIP  = {SCRIPT: 1, STYLE: 1, NOSCRIPT: 1};
var STORE = 'te-lang';

/* Собираем узлы один раз и запоминаем русский оригинал, чтобы любой
   переключатель возвращал страницу в исходное состояние без перезагрузки. */
var nodes = [];   // {n: текстовый узел, ru: оригинал}
var fields = [];  // {el, a: имя атрибута, ru: оригинал}

function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

function collect() {
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      if (SKIP[n.parentNode.nodeName]) return NodeFilter.FILTER_REJECT;
      return norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  var n;
  while ((n = w.nextNode())) nodes.push({n: n, ru: n.nodeValue});

  var all = document.querySelectorAll('[alt],[aria-label],[placeholder],[title]');
  for (var i = 0; i < all.length; i++) {
    for (var j = 0; j < ATTRS.length; j++) {
      var v = all[i].getAttribute(ATTRS[j]);
      if (v) fields.push({el: all[i], a: ATTRS[j], ru: v});
    }
  }
}

function apply(lang) {
  var d = DICT[lang];
  var i;
  for (i = 0; i < nodes.length; i++) {
    var o = nodes[i], key = norm(o.ru);
    // пробел по краям оригинала сохраняем — иначе слипнутся соседние элементы
    var hit = d && d[key];
    o.n.nodeValue = hit ? o.ru.replace(key, hit) : o.ru;
    if (hit && o.n.nodeValue.indexOf(hit) === -1) o.n.nodeValue = hit;
  }
  for (i = 0; i < fields.length; i++) {
    var f = fields[i], k = norm(f.ru), h = d && d[k];
    f.el.setAttribute(f.a, h || f.ru);
  }

  var t = d && d[norm(docTitle)];
  document.title = t || docTitle;
  if (metaDesc) {
    var m = d && d[norm(metaRu)];
    metaDesc.setAttribute('content', m || metaRu);
  }
  document.documentElement.lang = lang;

  var btns = document.querySelectorAll('.lang-btn');
  for (i = 0; i < btns.length; i++) {
    btns[i].classList.toggle('on', btns[i].dataset.lang === lang);
  }
  try { localStorage.setItem(STORE, lang); } catch (e) {}
}

var docTitle = document.title;
var metaDesc = document.querySelector('meta[name="description"]');
var metaRu = metaDesc ? metaDesc.getAttribute('content') : '';

function buildSwitch() {
  var host = document.querySelector('.nav .contacts') || document.querySelector('.nav');
  if (!host) return;
  var box = document.createElement('div');
  box.className = 'lang-switch';
  ['ru', 'en', 'tr'].forEach(function (l) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lang-btn';
    b.dataset.lang = l;
    b.textContent = l.toUpperCase();
    b.addEventListener('click', function () { apply(l); });
    box.appendChild(b);
  });
  host.appendChild(box);
}

collect();
buildSwitch();

var saved = null;
try { saved = localStorage.getItem(STORE); } catch (e) {}
apply(saved && DICT[saved] ? saved : 'ru');
})();
