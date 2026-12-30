/* Muath's English Lab — Learn Library page */
(() => {
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };

  Lab.initTheme();

  const LABELS = {
    '2nd-bac': '2nd Bac Units',
    grammar: 'Grammar',
    vocabulary: 'Vocabulary',
    writing: 'Writing',
    speaking: 'Speaking'
  };
  const ORDER = ['2nd-bac', 'grammar', 'vocabulary', 'writing', 'speaking'];

  let cat = 'All';
  let book = 'All';
  let query = '';

  function chip(label, active, onClick, count) {
    const b = el('button', null, `chip${active ? ' active' : ''}`);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(active));
    b.append(document.createTextNode(label));
    if (count != null) b.append(el('span', String(count), 'count'));
    b.addEventListener('click', onClick);
    return b;
  }

  function renderControls() {
    const cats = $('cats');
    cats.replaceChildren();
    cats.append(chip('All topics', cat === 'All', () => { cat = 'All'; book = 'All'; renderControls(); apply(); }, LIBRARY.length));
    ORDER.forEach(key => {
      const count = LIBRARY.filter(x => x.categories.includes(key)).length;
      cats.append(chip(LABELS[key], cat === key, () => { cat = key; book = 'All'; renderControls(); apply(); }, count));
    });

    const showBooks = cat === 'All' || cat === '2nd-bac';
    $('books').hidden = !showBooks;
    if (showBooks) {
      $('books').replaceChildren();
      ['All', 'Ticket 2', 'Gateway 2'].forEach(b => {
        const count = b === 'All'
          ? LIBRARY.filter(x => x.book).length
          : LIBRARY.filter(x => x.book === b).length;
        $('books').append(chip(b, book === b, () => { book = b; renderControls(); apply(); }, count));
      });
    }
  }

  function matches(item) {
    if (cat !== 'All' && !item.categories.includes(cat)) return false;
    if (book !== 'All' && item.book !== book) return false;
    if (query) {
      const hay = [item.title, item.book || '', item.unit ? `unit ${item.unit}` : '',
        ...item.categories.map(c => LABELS[c] || c), ...item.topics].join(' ').toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }

  const cards = LIBRARY.map((item, i) => {
    const card = el('article', null, 'card lib-card');
    card.dataset.cat = LABELS[item.category] || 'Grammar';
    card.style.animationDelay = `${Math.min(i * 15, 250)}ms`;

    const top = el('div', null, 'card-top');
    top.append(el('span', LABELS[item.category] || item.category, 'badge'));
    if (item.book) top.append(el('span', `${item.book} · U${item.unit}`, 'level'));
    card.append(top, el('h2', item.title));

    if (item.topics.length) {
      const topics = el('ul', null, 'topic-list');
      item.topics.slice(0, 4).forEach(t => topics.append(el('li', t)));
      const extra = item.topics.slice(4);
      extra.forEach(t => {
        const li = el('li', t);
        li.hidden = true;
        li.dataset.extra = '1';
        topics.append(li);
      });
      card.append(topics);
      if (extra.length) {
        const more = el('button', `+ Show ${extra.length} more topics`, 'btn btn-outline btn-sm');
        more.type = 'button';
        more.addEventListener('click', () => {
          const nowShown = more.dataset.open !== '1';
          topics.querySelectorAll('[data-extra]').forEach(li => li.hidden = !nowShown);
          more.textContent = nowShown ? '− Hide extra topics' : `+ Show ${extra.length} more topics`;
          more.dataset.open = nowShown ? '1' : '0';
        });
        card.append(more);
      }
    }

    const foot = el('div', null, 'lib-foot');
    const link = el('a', 'Read full guide ↗', 'btn btn-primary btn-sm');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const practice = el('a', 'Practice lessons →', 'btn btn-outline btn-sm');
    practice.href = `index.html?q=${encodeURIComponent(practiceTerm(item))}`;
    foot.append(link, practice);
    card.append(foot);
    $('grid').append(card);
    return card;
  });

  function practiceTerm(item) {
    const stop = new Set(['how', 'to', 'the', 'a', 'an', 'and', 'for', 'with', 'of', 'in', 'on', 'best', 'free', 'guide', 'exercises', 'exercise', 'english', 'unit', 'bac', '2nd', 'year', '2026']);
    const words = item.title.replace(/[^\w\s-]/g, ' ').split(/\s+/)
      .filter(w => w.length > 3 && !stop.has(w.toLowerCase()));
    return words[0] || item.categories[0];
  }

  function apply() {
    let shown = 0;
    LIBRARY.forEach((item, i) => {
      const ok = matches(item);
      cards[i].hidden = !ok;
      if (ok) shown++;
    });
    let empty = $('empty-state');
    if (!shown) {
      if (!empty) {
        empty = el('div', null, 'empty');
        empty.id = 'empty-state';
        empty.append(el('span', '🔍', 'emoji'), el('strong', 'No topics found'), el('p', 'Try another keyword or filter.'));
        const clear = el('button', 'Clear filters', 'btn btn-outline btn-sm');
        clear.type = 'button';
        clear.addEventListener('click', () => {
          cat = 'All'; book = 'All'; query = '';
          $('search').value = ''; $('clear-search').hidden = true;
          $('search-box').classList.remove('has-value');
          renderControls(); apply();
        });
        empty.append(clear);
        $('grid').append(empty);
      }
      empty.hidden = false;
    } else if (empty) empty.hidden = true;
    $('results').textContent = `Showing ${shown} of ${LIBRARY.length} topics`;
  }

  $('search').addEventListener('input', e => {
    query = e.target.value.trim().toLowerCase();
    $('clear-search').hidden = !e.target.value;
    $('search-box').classList.toggle('has-value', !!e.target.value);
    apply();
  });
  $('clear-search').addEventListener('click', () => {
    $('search').value = ''; query = '';
    $('clear-search').hidden = true;
    $('search-box').classList.remove('has-value');
    apply(); $('search').focus();
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault(); $('search').focus();
    }
    if (e.key === 'Escape' && document.activeElement === $('search')) $('search').blur();
  });

  renderControls();
  apply();
})();
