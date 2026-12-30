/* Muath's English Lab — lessons page */
(() => {
  const S = Lab.state;
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const $ = id => document.getElementById(id);

  let cat = 'All';
  let quick = 'all';
  let query = '';
  const wrongCounts = {};   // per-card wrong attempts in this session

  Lab.initTheme();

  /* ---------- Build cards once, update state dynamically ---------- */
  const cards = LESSONS.map((lesson, index) => {
    const card = el('article', null, 'card');
    card.dataset.cat = lesson.category;
    card.dataset.id = lesson.id;
    card.style.animationDelay = `${Math.min(index * 25, 300)}ms`;

    const top = el('div', null, 'card-top');
    top.append(
      el('span', lesson.category, 'badge'),
      el('span', lesson.level, 'level')
    );
    const actions = el('div', null, 'card-actions');
    const saveBtn = el('button', '☆', 'mini-btn');
    saveBtn.type = 'button';
    saveBtn.dataset.act = 'save';
    saveBtn.setAttribute('aria-label', 'Save lesson for later');
    saveBtn.title = 'Save for later';
    const solvedIcon = el('span', '✓', 'mini-btn is-solved');
    solvedIcon.title = 'Lesson solved';
    solvedIcon.hidden = true;
    actions.append(saveBtn, solvedIcon);
    top.append(actions);

    const notes = el('div', null, 'study-note');
    notes.append(
      el('p', lesson.rule, 'rule'),
      el('p', null, 'example')
    );
    notes.querySelector('.example').append(el('strong', 'Example: '), document.createTextNode(lesson.example));

    const question = el('p', lesson.question, 'question');
    const options = el('div', null, 'options');
    const feedback = el('p', null, 'feedback');
    feedback.hidden = true;

    lesson.options.forEach((option, choice) => {
      const btn = el('button', option, 'opt');
      btn.type = 'button';
      btn.addEventListener('click', () => answer(lesson, choice, btn, options, feedback, card));
      options.append(btn);
    });

    saveBtn.addEventListener('click', () => {
      const i = S.saved.indexOf(lesson.id);
      if (i === -1) {
        S.saved.push(lesson.id);
        Lab.toast('Saved to your review list', '⭐');
      } else {
        S.saved.splice(i, 1);
      }
      Lab.save();
      updateCard(card, lesson);
      renderControls();
      applyFilters();
    });

    card.append(top, el('h2', lesson.title), notes, question, options, feedback);
    $('grid').append(card);
    return card;
  });

  function answer(lesson, choice, btn, options, feedback, card) {
    S.answers++;
    const isCorrect = choice === lesson.answer;
    const alreadySolved = !!S.solved[lesson.id];

    if (isCorrect) {
      S.correct++;
      card.classList.add('revealed');
      [...options.children].forEach((b, i) => {
        b.disabled = i === choice;
        if (i !== choice) b.classList.remove('wrong');
      });
      btn.classList.add('correct');
      feedback.className = 'feedback good';
      feedback.innerHTML = '';
      feedback.append(el('strong', alreadySolved ? 'Correct ✓' : 'Nice work! ✓'), document.createTextNode(lesson.explanation));
      feedback.hidden = false;

      if (!alreadySolved) {
        const firstTry = (wrongCounts[lesson.id] || 0) === 0;
        S.solved[lesson.id] = { attempts: 1, firstTry, at: Lab.today() };
        S.xp += firstTry ? 20 : 10;
        Lab.touchStreak();
        Lab.save();
        updateStats();
        renderControls();
        // Let the learner read the explanation before an "unsolved" filter removes the card
        setTimeout(applyFilters, 1800);
        celebrate(lesson);
      } else {
        Lab.save();
      }
    } else {
      wrongCounts[lesson.id] = (wrongCounts[lesson.id] || 0) + 1;
      btn.classList.add('wrong');
      btn.disabled = true;
      if (!S.missed.includes(lesson.id)) S.missed.push(lesson.id);
      feedback.className = 'feedback bad';
      feedback.innerHTML = '';
      const hint = wrongCounts[lesson.id] >= 2
        ? `Hint: ${lesson.explanation} Try again.`
        : 'Not quite — give it another try.';
      feedback.append(el('strong', 'Try again ✗'), document.createTextNode(hint));
      feedback.hidden = false;
      Lab.save();
      updateStats();
      renderControls();
      applyFilters();
    }
  }

  function celebrate(lesson) {
    const total = Object.keys(S.solved).length;
    if (total === LESSONS.length) {
      Lab.confetti(70);
      Lab.toast('You completed every lesson! Amazing work 🎉', '🏆');
    } else if (LESSONS.filter(l => l.category === lesson.category)
      .every(l => S.solved[l.id])) {
      Lab.confetti(45);
      Lab.toast(`${lesson.category} category complete! 🎉`, '🎊');
    } else if (total === 1) {
      Lab.toast('First lesson solved! +20 XP ⚡', '🌟');
    } else {
      Lab.toast(`+${(wrongCounts[lesson.id] || 0) === 0 ? 20 : 10} XP earned ⚡`, '✨');
    }
  }

  function updateCard(card, lesson) {
    const solved = !!S.solved[lesson.id];
    const saved = S.saved.includes(lesson.id);
    card.classList.toggle('solved', solved);
    const saveBtn = card.querySelector('[data-act="save"]');
    saveBtn.textContent = saved ? '★' : '☆';
    saveBtn.classList.toggle('is-saved', saved);
    saveBtn.setAttribute('aria-pressed', String(saved));
    card.querySelector('.is-solved').hidden = !solved;
  }

  /* ---------- Stats & progress ---------- */
  function updateStats() {
    const solved = Object.keys(S.solved).length;
    const total = LESSONS.length;
    const pct = Math.round((solved / total) * 100);
    const accuracy = S.answers ? Math.round((S.correct / S.answers) * 100) : null;

    $('st-solved').innerHTML = `${solved} <small>/ ${total}</small>`;
    $('st-accuracy').textContent = accuracy == null ? '—' : `${accuracy}%`;
    $('st-streak').innerHTML = `${S.streak.days} <small>${S.streak.days === 1 ? 'day' : 'days'}</small>`;
    $('st-xp').textContent = S.xp.toLocaleString();
    $('progress-text').textContent = `${solved} of ${total} lessons completed · ${pct}%`;
    $('progress-fill').style.width = `${pct}%`;
    $('progress-bar').setAttribute('aria-valuenow', String(pct));
  }

  /* ---------- Controls ---------- */
  function chip(label, active, onClick, count) {
    const b = el('button', null, `chip${active ? ' active' : ''}`);
    b.type = 'button';
    b.append(document.createTextNode(label));
    if (count != null) b.append(el('span', String(count), 'count'));
    b.setAttribute('aria-pressed', String(active));
    b.addEventListener('click', onClick);
    return b;
  }

  function renderControls() {
    const cats = $('cats');
    cats.replaceChildren();
    ['All', ...new Set(LESSONS.map(l => l.category))].forEach(c => {
      const count = c === 'All' ? LESSONS.length : LESSONS.filter(l => l.category === c).length;
      cats.append(chip(c, cat === c, () => { cat = c; renderControls(); applyFilters(); }, count));
    });

    const filters = $('filters');
    filters.replaceChildren();
    const quickDefs = [
      ['all', 'All lessons'],
      ['unsolved', 'To solve', LESSONS.filter(l => !S.solved[l.id]).length],
      ['saved', 'Saved', S.saved.length],
      ['missed', 'Review', S.missed.length]
    ];
    quickDefs.forEach(([key, label, count]) => {
      filters.append(chip(label, quick === key, () => { quick = key; renderControls(); applyFilters(); }, count));
    });

    $('quiz-mode').checked = !!S.quizMode;
    $('grid').classList.toggle('quiz-mode', !!S.quizMode);
  }

  function visible(lesson) {
    if (cat !== 'All' && lesson.category !== cat) return false;
    if (quick === 'unsolved' && S.solved[lesson.id]) return false;
    if (quick === 'saved' && !S.saved.includes(lesson.id)) return false;
    if (quick === 'missed' && !S.missed.includes(lesson.id)) return false;
    if (query) {
      const haystack = [lesson.title, lesson.category, lesson.rule, lesson.example, lesson.question,
        ...lesson.options, lesson.level].join(' ').toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  }

  function applyFilters() {
    let shown = 0;
    LESSONS.forEach((lesson, i) => {
      const ok = visible(lesson);
      cards[i].hidden = !ok;
      if (ok) shown++;
    });
    let empty = $('empty-state');
    if (shown === 0) {
      if (!empty) {
        empty = el('div', null, 'empty');
        empty.id = 'empty-state';
        empty.append(el('span', '🔍', 'emoji'), el('strong', 'No lessons found'),
          el('p', 'Try a different search or clear your filters.'));
        const clear = el('button', 'Clear filters', 'btn btn-outline btn-sm');
        clear.type = 'button';
        clear.addEventListener('click', () => {
          cat = 'All'; quick = 'all'; $('search').value = ''; query = '';
          $('clear-search').hidden = true; $('search-box').classList.remove('has-value');
          renderControls(); applyFilters();
        });
        empty.append(clear);
        $('grid').append(empty);
      }
      empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }
    $('results').textContent = `Showing ${shown} of ${LESSONS.length} lessons`;
  }

  /* ---------- Toolbar events ---------- */
  $('search').addEventListener('input', e => {
    query = e.target.value.trim().toLowerCase();
    $('clear-search').hidden = !e.target.value;
    $('search-box').classList.toggle('has-value', !!e.target.value);
    applyFilters();
  });
  $('clear-search').addEventListener('click', () => {
    $('search').value = ''; query = '';
    $('clear-search').hidden = true;
    $('search-box').classList.remove('has-value');
    applyFilters();
    $('search').focus();
  });
  $('quiz-mode').addEventListener('change', e => {
    S.quizMode = e.target.checked;
    Lab.save();
    $('grid').classList.toggle('quiz-mode', S.quizMode);
    if (!S.quizMode) cards.forEach(c => c.classList.remove('revealed'));
    Lab.toast(S.quizMode ? 'Quiz mode on — recall the rule first 🧠' : 'Study notes visible 📖');
  });

  function focusLesson(lesson) {
    const index = LESSONS.indexOf(lesson);
    const card = cards[index];
    if (card.hidden) { cat = 'All'; quick = 'all'; renderControls(); applyFilters(); }
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('flash');
    setTimeout(() => card.classList.remove('flash'), 1800);
    const firstOption = card.querySelector('.opt:not(:disabled)');
    if (firstOption) setTimeout(() => firstOption.focus({ preventScroll: true }), 350);
  }

  $('start').addEventListener('click', () => {
    const next = LESSONS.find(l => !S.solved[l.id]) || LESSONS[0];
    focusLesson(next);
  });
  $('surprise').addEventListener('click', () => {
    const pool = LESSONS.filter((l, i) => !cards[i].hidden) ;
    const list = pool.length ? pool : LESSONS.filter(l => !S.solved[l.id]);
    const pick = list[Math.floor(Math.random() * list.length)];
    if (pick) focusLesson(pick);
  });
  $('reset').addEventListener('click', () => {
    if (!confirm('Reset all solved lessons, XP, saved items, and exam best scores?')) return;
    const theme = S.theme;
    Object.assign(S, Lab.defaults, { theme });
    S.solved = {}; S.saved = []; S.missed = []; S.streak = { ...Lab.defaults.streak };
    S.exams = {}; S.drafts = {};
    Object.keys(wrongCounts).forEach(k => delete wrongCounts[k]);
    cards.forEach((card, i) => {
      card.classList.remove('solved', 'revealed');
      const fb = card.querySelector('.feedback');
      fb.hidden = true; fb.textContent = '';
      card.querySelectorAll('.opt').forEach(b => { b.disabled = false; b.classList.remove('correct', 'wrong'); });
      updateCard(card, LESSONS[i]);
    });
    Lab.save(); updateStats(); renderControls(); applyFilters();
    Lab.toast('Progress reset — fresh start! 🌱');
  });

  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      $('search').focus();
    }
    if (e.key === 'Escape' && document.activeElement === $('search')) $('search').blur();
  });

  /* ---------- Init ---------- */
  const initialQuery = new URLSearchParams(location.search).get('q');
  if (initialQuery) {
    $('search').value = initialQuery;
    query = initialQuery.trim().toLowerCase();
    $('clear-search').hidden = !initialQuery;
    $('search-box').classList.toggle('has-value', !!initialQuery);
  }
  cards.forEach((card, i) => updateCard(card, LESSONS[i]));
  updateStats();
  renderControls();
  applyFilters();
})();
