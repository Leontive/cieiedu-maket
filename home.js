{
  const fields = {
    dir: [['', 'Любое'], ['ped', 'Педагогам'], ['ai', 'ИИ и STEM'], ['med', 'Медикам'], ['ws', 'WorldSkills'], ['biz', 'Управление и право']],
    year: [['', 'Любой'], ...[2026, 2025, 2024, 2023, 2022].map(y => [y, String(y)])]
  };
  for (const [name, list] of Object.entries(fields)) {
    const input = document.getElementById(`${name}-value`);
    makeDrop(document.getElementById(`find-${name}`), document.getElementById(`find-${name}-list`), list.map(x => x[1]), i => {
      input.value = list[i][0];
      input.disabled = !i;
    });
  }
  const top = document.querySelector('.top');
  const paint = () => top.classList.toggle('solid', scrollY > 60);
  addEventListener('scroll', paint, { passive: true });
  paint();
}
