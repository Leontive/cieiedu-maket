{
  const programs = [
    ['Китай, Ханчжоу', 'Дошкольное воспитание и обучение: курс повышения квалификации', 'Декабрь', 2026, 'ped', 'study_china'],
    ['Малайзия и Сингапур', 'Две страны, новый опыт, тысячи идей', 'Декабрь', 2026, 'ai ped', 'mal_sin'],
    ['Инновации в медицинском образовании', 'Симуляционные, цифровые здоровьесберегающие и оптимизационные технологии', '7–14 июня', 2026, 'med', 'med_inn'],
    ['Финляндия и Скандинавия', 'Педагогические инновации и феноменальное обучение: подготовка учителей XXI века', '19–25 апреля', 2026, 'ped', 'fin_ped'],
    ['США', 'Трансформация искусственного интеллекта и образования: опыт университетских исследований', '22–29 марта', 2026, 'ai ped', 'usa_ai'],
    ['Великобритания', 'Будущее образования и искусственный интеллект: EdTech-тренды в рамках Bett Show 2026', '18–25 января', 2026, 'ai ped', 'gb_ai'],
    ['Малайзия и Сингапур', 'Современные модели STEM-образования: робототехника, цифровые лаборатории, междисциплинарные проекты', '7–14 декабря', 2025, 'ai ped', 'mal_sin'],
    ['Турция', 'Инклюзивное образование: инновационные подходы и вызовы', '22–27 октября', 2025, 'ped', 'turk_ink'],
    ['Китай', 'ИИ и WorldSkills: синергия инноваций в профессиональном образовании', '13–20 сентября', 2025, 'ai ws', 'ch_ai'],
    ['Англия', 'AI в образовании', '30 июня – 6 июля', 2025, 'ai ped', 'ai_brit'],
    ['Китай', 'Инновационные стратегии подготовки рабочих кадров: как готовить чемпионов WorldSkills', '17–22 мая', 2025, 'ws', 'study_china', 'study_china'],
    ['Япония', 'Образовательная практика и методология Lesson Study', '31 марта – 7 апреля', 2025, 'ped', 'jap_ls', 'study_jap'],
    ['Великобритания', 'Цифровая трансформация в образовании: тренинг по ИИ и EdTech', '17–24 января', 2025, 'ai ped', 'ai_brit'],
    ['Сингапур', 'STEM-образование как инновационная технология для Индустрии 4.0', '7–14 декабря', 2024, 'ai ped', 'sing_stem2'],
    ['Турция', 'Инклюзивное образование в XXI веке: особенности и перспективы', '22 октября – 2 ноября', 2024, 'ped', 'tur_incl', 'turciya_incl'],
    ['Сингапур', 'STEM-образование как инновационная технология для Индустрии 4.0', '8–16 августа', 2024, 'ai ped', 'sing_stem', 'sing_stem'],
    ['Британия и Шотландия', 'Современные подходы в развитии системы профессионального образования', '20–26 апреля', 2024, 'ped', 'ang_shot', 'prog_ang_shot'],
    ['Казань, Татарстан', 'Стандарты WorldSkills по компетенции «Флористика»', '19–29 марта', 2024, 'ws', 'tat_flor', 'prog_flor'],
    ['Казань, Татарстан', 'Стандарты WorldSkills по компетенции «Поварское дело»', '18–28 марта', 2024, 'ws', 'tat_pov', 'prog_pov'],
    ['Казань, Татарстан', 'Стандарты WorldSkills по компетенции «Сварочные технологии»', '17–29 марта', 2024, 'ws', 'tat_svar', 'prog_svar'],
    ['Южная Корея', 'Медицинский бизнес: beauty-индустрия', '3–9 марта', 2024, 'med', 'seul_med', 'seul-med'],
    ['ОАЭ', 'Менеджмент в образовании', '5–11 февраля', 2024, 'ped biz', 'dubai', 'dubai-tipo'],
    ['Северный Кипр, Турция', 'Современные подходы в архитектуре и строительстве', '16–21 декабря', 2023, 'biz', 'kipr'],
    ['США, Нью-Йорк', 'Современные стандарты профессионального образования', '21–27 октября', 2023, 'ped', 'ny'],
    ['Защита прав человека', 'Международная и европейская система защиты прав человека и интересов государства', '10–19 октября', 2023, 'biz', 'pravo'],
    ['Польша', 'Развитие профессионального образования на основе стандартов WorldSkills', '6–12 сентября', 2023, 'ws', 'polsha'],
    ['Грузия', 'Практики менеджмента', '11–17 июня', 2023, 'biz', 'gruz'],
    ['Франция, Париж', 'Современные стандарты в профессиональном образовании', '7–13 марта', 2023, 'ped', 'paris'],
    ['ОАЭ, Дубай', 'Современные стандарты профессионального медицинского образования', '5–11 февраля', 2023, 'med', 'oae'],
    ['Онлайн-стажировка', 'Инклюзивное образование в ТиПО: современный взгляд и подходы', '9–20 декабря', 2022, 'ped', 'online_incl'],
    ['Онлайн-курс', 'Ультразвуковая диагностика. Базовый модуль', '24 октября – 4 ноября', 2022, 'med', 'uzi'],
    ['Южная Корея', 'Профессиональное мастерство на основе стандартов WorldSkills', '12–18 октября', 2022, 'ws', 'korea']
  ];
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const list = document.getElementById('all'), dirs = document.getElementById('dirs'), year = document.getElementById('year'), count = document.getElementById('count');
  const years = [...new Set(programs.map(p => p[3]))];
  const menu = document.getElementById('years'), label = year.querySelector('span');
  const options = ['', ...years].map((y, i) => {
    const o = el('li', { id: `year-${i}`, textContent: y || 'Все годы' });
    o.setAttribute('role', 'option');
    return o;
  });
  menu.append(...options);

  const card = ([place, topic, dates, y, , pic, pdf]) => {
    const body = el('div', {}, el('h3', { textContent: place }), el('p', { textContent: topic }), el('time', { textContent: `${dates} ${y}` }));
    if (pdf) body.append(el('a', { className: 'pdf', href: `files/${pdf}.pdf`, target: '_blank', textContent: 'Программа (PDF)' }));
    return el('article', { className: 'card' }, el('img', { src: `img/${pic}.jpg`, alt: '', loading: 'lazy' }), body);
  };
  const word = n => n % 10 === 1 && n % 100 !== 11 ? 'программа' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 'программы' : 'программ';
  let dir = 'all', picked = 0, active = 0, typed = '', timer;
  const draw = () => {
    const found = programs.filter(p => (dir === 'all' || p[4].split(' ').includes(dir)) && (!picked || p[3] === years[picked - 1]));
    count.textContent = found.length ? `${found.length} ${word(found.length)}` : 'Таких программ пока нет. Выберите другой год или направление.';
    list.replaceChildren(...years.filter(y => found.some(p => p[3] === y)).map(y =>
      el('section', { className: 'year' }, el('h2', { textContent: y }), el('div', { className: 'cards' }, ...found.filter(p => p[3] === y).map(card)))));
  };
  dirs.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    dir = b.dataset.f;
    for (const x of dirs.children) x.setAttribute('aria-pressed', x === b);
    draw();
  });
  const point = i => {
    active = Math.max(0, Math.min(options.length - 1, i));
    options.forEach((o, n) => o.classList.toggle('on', n === active));
    year.setAttribute('aria-activedescendant', options[active].id);
  };
  const toggle = open => {
    menu.hidden = !open;
    year.setAttribute('aria-expanded', open);
    if (!open) return year.removeAttribute('aria-activedescendant');
    const box = year.getBoundingClientRect(), need = menu.offsetHeight + 16;
    menu.classList.toggle('up', innerHeight - box.bottom < need && box.top > need);
    typed = '';
    point(picked);
  };
  const pick = i => {
    picked = i;
    label.textContent = i ? years[i - 1] : 'Все годы';
    options.forEach((o, n) => o.setAttribute('aria-selected', n === i));
  };
  const choose = i => { pick(i); toggle(false); draw(); };
  year.addEventListener('click', () => toggle(menu.hidden));
  year.addEventListener('blur', () => toggle(false));
  year.addEventListener('keydown', e => {
    const steps = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: options.length - 1 };
    if (e.key in steps) {
      e.preventDefault();
      if (menu.hidden) toggle(true); else point(steps[e.key]);
    } else if (!menu.hidden && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') toggle(false);
    else if (/^\d$/.test(e.key)) {
      if (menu.hidden) toggle(true);
      clearTimeout(timer);
      typed += e.key;
      timer = setTimeout(() => { typed = ''; }, 1000);
      const i = years.findIndex(y => String(y).startsWith(typed));
      if (i >= 0) point(i + 1);
    }
  });
  menu.addEventListener('pointerdown', e => e.preventDefault());
  menu.addEventListener('mousedown', e => e.preventDefault());
  menu.addEventListener('pointermove', e => { const i = options.indexOf(e.target); if (i >= 0 && i !== active) point(i); });
  menu.addEventListener('click', e => { const i = options.indexOf(e.target); if (i >= 0) choose(i); });
  pick(0);
  draw();
}
