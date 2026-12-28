(() => {
  const grid = document.querySelector('.work-grid');
  const edit = document.querySelector('#work-edit');
  const status = document.querySelector('#work-status');
  const filters = [...document.querySelectorAll('.work-filters button')];
  const cards = [...grid.querySelectorAll('[data-work]')];
  const groups = [...grid.querySelectorAll('[data-group]')];
  function arrange(order) {
    for (const heading of groups) {
      grid.append(heading, ...order.filter(card => card.dataset.type === heading.dataset.group));
    }
  }
  const currentOrder = () => [...grid.querySelectorAll('[data-work]')];
  arrange(cards);
  const key = 'judra.recent-work.order.v1';
  let editing = false;
  let selected = null;

  try {
    const order = JSON.parse(localStorage.getItem(key));
    const byId = new Map(cards.map(card => [card.dataset.work, card]));
    if (Array.isArray(order) && order.length === cards.length &&
        new Set(order).size === cards.length && order.every(id => byId.has(id))) {
      arrange(order.map(id => byId.get(id)));
    }
  } catch { /* Use the portfolio order when storage is unavailable. */ }

  function filterBy(type) {
    filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === type));
    cards.forEach(card => { card.hidden = type !== 'all' && card.dataset.type !== type; });
    groups.forEach(heading => { heading.hidden = type !== 'all' && heading.dataset.group !== type; });
  }
  filters.forEach(button => button.onclick = () => filterBy(button.dataset.filter));

  function updateControls() {
    currentOrder().forEach((card, index) => {
      const button = card.querySelector('.move-work');
      button.disabled = Boolean(selected && selected.dataset.type !== card.dataset.type);
      button.textContent = (index + 1) + ' · ' + (selected === card ? '선택 해제' : selected ? '이 자리와 교환' : '선택');
      button.setAttribute('aria-pressed', selected === card);
      button.setAttribute('aria-label', (card.querySelector('h3')?.textContent || '빈 슬롯') + ', ' + button.textContent);
    });
  }
  edit.onclick = () => {
    if (editing) {
      try {
        localStorage.setItem(key, JSON.stringify(currentOrder().map(card => card.dataset.work)));
      } catch {
        status.textContent = '저장할 수 없습니다. 브라우저의 로컬 저장소 설정을 확인해 주세요.';
        return;
      }
    }
    editing = !editing;
    grid.classList.toggle('editing', editing);
    selected = null;
    edit.textContent = editing ? '수정확인' : '위치 수정';
    edit.setAttribute('aria-pressed', editing);
    filterBy('all');
    filters.forEach(button => { button.disabled = editing; });
    status.textContent = editing ? '옮길 카드와 자리를 차례로 선택하면 두 위치가 바뀝니다.' : '이 브라우저에 순서를 저장했습니다.';
    cards.forEach(card => {
      const link = card.querySelector('a');
      if (link) link.inert = editing;
      if (!editing) { card.querySelector('.move-work').remove(); return; }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'move-work';
      card.append(button);
      button.onclick = () => {
        if (selected && selected !== card) {
          const order = currentOrder();
          const from = order.indexOf(selected), to = order.indexOf(card);
          [order[from], order[to]] = [order[to], order[from]];
          arrange(order);
          selected = null;
          button.focus();
        } else selected = selected === card ? null : card;
        updateControls();
      };
    });
    if (editing) updateControls();
  };
})();
