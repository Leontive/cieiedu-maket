{
  const papers = [
    { topic: 'Образование', title: 'Название статьи', author: 'Имя и фамилия автора', sample: true },
    { topic: 'Международное образование', title: 'Название статьи', author: 'Имя и фамилия автора', sample: true },
    { topic: 'Исследования', title: 'Название статьи', author: 'Имя и фамилия автора', sample: true }
  ];
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const get = id => document.getElementById(id);

  const topics = get('topics'), list = get('papers');
  const card = p => el('article', { className: 'paper' },
    el('p', { className: 'paper-top' }, el('span', { textContent: p.topic }), ...(p.sample ? [el('b', { textContent: 'Образец' })] : [])),
    el('h3', { textContent: p.title }),
    el('p', { textContent: p.author }),
    ...(p.date ? [el('time', { textContent: p.date })] : []),
    ...(p.file ? [el('a', { className: 'pdf', href: p.file, target: '_blank', textContent: 'Читать статью' })] : []));
  const draw = n => {
    const names = ['', 'Образование', 'Международное образование', 'Исследования'], found = papers.filter(p => !n || p.topic === names[n]);
    [...topics.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    list.replaceChildren(...(found.length ? found.map(card) : [el('p', { textContent: 'В этой теме статей пока нет.' })]));
  };
  topics.addEventListener('click', e => { const n = [...topics.children].indexOf(e.target.closest('button')); if (n >= 0) draw(n); });
  draw(0);

  const form = get('paper'), file = get('file'), box = file.parentElement, name = get('file-name'), info = get('file-note'), clear = get('file-x'), note = form.querySelector('.ok');
  const start = 'Выберите файл или перетащите его сюда', limits = 'Word или PDF, до 20 МБ';
  const size = n => n < 1048576 ? [Math.max(1, Math.round(n / 1024)), 'КБ'] : [(n / 1048576).toFixed(1).replace('.0', ''), 'МБ'];
  const show = () => {
    const f = file.files[0];
    const error = !f ? '' : !/\.(docx?|pdf)$/i.test(f.name) ? 'Подойдёт только файл Word или PDF.' : f.size > 20 * 1048576 ? 'Файл больше 20 МБ. Прикрепите файл меньшего размера.' : '';
    if (f) name.setAttribute('translate', 'no'); else name.removeAttribute('translate');
    name.textContent = f ? f.name : start;
    info.textContent = error || (f ? size(f.size).join(' ') : limits);
    file.setCustomValidity(tr(error));
    box.classList.toggle('has', !!f && !error);
    box.classList.toggle('bad', !!error);
    clear.hidden = !f;
    note.textContent = '';
  };
  file.addEventListener('change', show);
  clear.addEventListener('click', () => { file.value = ''; show(); file.focus(); });
  for (const type of ['dragenter', 'dragover']) file.addEventListener(type, () => box.classList.add('over'));
  for (const type of ['dragleave', 'drop']) file.addEventListener(type, () => box.classList.remove('over'));
  form.addEventListener('input', () => { note.textContent = ''; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    note.textContent = 'Это макет: форма заполнена верно, но статья никуда не отправлена.';
  });
}
