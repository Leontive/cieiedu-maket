const makeDrop = (button, menu, labels, change) => {
  const label = button.querySelector('span');
  let picked = 0, active = 0, typed = '', timer;
  const options = labels.map((text, i) => {
    const o = Object.assign(document.createElement('li'), { id: `${button.id}-${i}`, textContent: text });
    o.setAttribute('role', 'option');
    return o;
  });
  menu.append(...options);
  const point = i => {
    active = Math.max(0, Math.min(options.length - 1, i));
    options.forEach((o, n) => o.classList.toggle('on', n === active));
    button.setAttribute('aria-activedescendant', options[active].id);
  };
  const toggle = open => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', open);
    if (!open) return button.removeAttribute('aria-activedescendant');
    const box = button.getBoundingClientRect(), need = menu.offsetHeight + 16;
    menu.classList.toggle('up', innerHeight - box.bottom < need && box.top > need);
    typed = '';
    point(picked);
  };
  const pick = i => {
    picked = i;
    label.textContent = labels[i];
    options.forEach((o, n) => o.setAttribute('aria-selected', n === i));
  };
  const choose = i => { pick(i); toggle(false); change(i); };
  button.addEventListener('click', () => toggle(menu.hidden));
  button.addEventListener('blur', () => toggle(false));
  button.addEventListener('keydown', e => {
    const steps = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: options.length - 1 };
    if (e.key in steps) {
      e.preventDefault();
      if (menu.hidden) toggle(true); else point(steps[e.key]);
    } else if (!menu.hidden && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') toggle(false);
    else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (menu.hidden) toggle(true);
      clearTimeout(timer);
      typed += e.key.toLowerCase();
      timer = setTimeout(() => { typed = ''; }, 1000);
      const i = options.findIndex(o => o.textContent.toLowerCase().startsWith(typed));
      if (i >= 0) point(i);
    }
  });
  menu.addEventListener('pointerdown', e => e.preventDefault());
  menu.addEventListener('mousedown', e => e.preventDefault());
  menu.addEventListener('pointermove', e => { const i = options.indexOf(e.target); if (i >= 0 && i !== active) point(i); });
  menu.addEventListener('click', e => { const i = options.indexOf(e.target); if (i >= 0) choose(i); });
  pick(0);
  return pick;
};
