{
  const partners = [
    [1,'Совет Европы','https://www.coe.int/en/web/portal/home'],
    [2,'Европейский парламент','https://www.europarl.europa.eu/portal/en/'],
    [3,'Палата нотариусов Парижа','https://paris.notaires.fr/fr'],
    [4,'Академия Парижа','https://www.ac-paris.fr'],
    [5,'New York City College of Technology','https://www.citytech.cuny.edu'],
    [6,'Institute of Culinary Education','https://www.ice.edu/'],
    [7,'New York Department of State','https://dos.ny.gov'],
    [8,'Amber Expo','https://amberexpo.pl'],
    [9,'Korea Vocational College of Information and Technology','https://www.koreait.ac.kr/eng/'],
    [10,'JK Plastic Surgery Center','https://jkplastic.com'],
    [11,'CCI Vienne','https://www.poitiers.cci.fr'],
    [12,'Škoda','https://www.skoda-auto.com'],
    [13,'Kraftfahrzeuggewerbe Region Dresden','https://www.kfz-dresden.de'],
    [14,'HRD Korea','https://www.hrdkorea.or.kr']
  ];
  const logos = document.getElementById('logos');
  if (logos) logos.innerHTML = partners.map(([n, name, url]) =>
    `<a href="${url}"><img src="img/p${n}.jpg" alt="${name}" loading="lazy"></a>`).join('');

  const tabs = document.getElementById('tabs');
  if (tabs) tabs.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    for (const x of tabs.children) x.setAttribute('aria-pressed', x === b);
    for (const c of document.querySelectorAll('#cards .card')) {
      const t = c.dataset.t.split(' ');
      c.hidden = !(b.dataset.f === 'all' || t.includes('all') || t.includes(b.dataset.f));
    }
  });

  addEventListener('pointerdown', () => document.documentElement.classList.add('pointer'), true);
  addEventListener('keydown', e => { if (e.key === 'Tab') document.documentElement.classList.remove('pointer'); }, true);

  const burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', () => { menu.showModal(); burger.setAttribute('aria-expanded', true); });
  menu.addEventListener('close', () => burger.setAttribute('aria-expanded', menu.open));
  menu.addEventListener('click', e => { if (e.target.closest('a,button')) menu.close(); }, true);
  menu.addEventListener('touchmove', e => {
    if (e.touches.length === 1 && (e.target === menu || menu.scrollHeight <= menu.clientHeight)) e.preventDefault();
  }, { passive: false });
  matchMedia('(min-width:940.02px)').addEventListener('change', e => { if (e.matches && menu.open) menu.close(); });
  addEventListener('pageshow', e => { if (e.persisted && menu.open) menu.close(); });

  if (document.getElementById('slider')) {
  const SEC = 7;
  const box = document.getElementById('slider'), slides = [...box.querySelectorAll('.slide')], dots = document.getElementById('dots');
  let now = 0, hold = false, stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Слайд ${i + 1}"></button>`).join('');
  const show = i => {
    now = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('on', k === now); s.inert = k !== now; dots.children[k].setAttribute('aria-current', k === now); });
  };
  const pause = document.getElementById('pause');
  const setStop = v => { stopped = v; box.classList.toggle('stop', v); pause.setAttribute('aria-label', v ? 'Включить показ' : 'Остановить показ'); };
  let timer;
  const restart = () => { clearInterval(timer); timer = setInterval(() => { if (!hold && !stopped && !document.hidden && !document.querySelector('dialog[open]')) show(now + 1); }, SEC * 1000); };
  const go = i => { show(i); restart(); };
  document.getElementById('prev').addEventListener('click', () => go(now - 1));
  document.getElementById('next').addEventListener('click', () => go(now + 1));
  dots.addEventListener('click', e => { const i = [...dots.children].indexOf(e.target); if (i >= 0) go(i); });
  pause.addEventListener('click', () => { setStop(!stopped); restart(); });
  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold = true; });
  box.addEventListener('pointerleave', () => { hold = false; });
  box.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) hold = true; });
  box.addEventListener('focusout', () => { hold = false; });
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) go(now + (d < 0 ? 1 : -1)); });
  setStop(stopped); show(0); restart();
  }

  for (const b of document.querySelectorAll('[data-open]')) b.addEventListener('click', () => {
    const d = document.getElementById(b.dataset.open);
    d.querySelector('.ok').textContent = '';
    d.showModal();
  });
  for (const d of document.querySelectorAll('dialog')) {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) d.close(); });
    d.querySelector('form')?.addEventListener('submit', e => {
      e.preventDefault();
      d.querySelector('.ok').textContent = 'Это макет: форма заполнена верно, но данные никуда не отправлены.';
    });
  }
}
