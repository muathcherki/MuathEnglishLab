/* Muath's English Lab — Bac exams page */
(() => {
  const S = Lab.state;
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };

  Lab.initTheme();

  let exam = EXAMS[0];
  let selects = [];
  let remaining = exam.timeLimit;
  let running = false;
  let ticker = null;

  /* ---------- Exam tabs ---------- */
  function renderTabs() {
    const tabs = $('exam-tabs');
    tabs.replaceChildren();
    EXAMS.forEach((e, i) => {
      const b = el('button', null, `chip${e.id === exam.id ? ' active' : ''}`);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(e.id === exam.id));
      b.append(document.createTextNode(`${i + 1}. ${e.title}`));
      const best = S.exams[e.id]?.best;
      if (best != null) b.append(el('span', `★ ${best}/${e.reading.questions.length}`, 'count'));
      b.addEventListener('click', () => loadExam(e));
      tabs.append(b);
    });
  }

  /* ---------- Timer ---------- */
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }
  function renderTimer() {
    $('timer').textContent = formatTime(remaining);
    $('timer-box').classList.toggle('urgent', remaining <= 60 && remaining > 0);
    $('timer-toggle').textContent = running ? '⏸' : '▶';
  }
  function stopTimer() {
    running = false;
    clearInterval(ticker);
    ticker = null;
    renderTimer();
  }
  function startTimer() {
    if (running) return;
    running = true;
    renderTimer();
    ticker = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      renderTimer();
      if (remaining === 0) {
        stopTimer();
        Lab.toast("Time's up! You can still check your answers ⏱", '⏰');
      }
    }, 1000);
  }
  $('timer-toggle').addEventListener('click', () => running ? stopTimer() : startTimer());

  /* ---------- Load an exam ---------- */
  function loadExam(next) {
    stopTimer();
    exam = next;
    remaining = exam.timeLimit;
    renderTimer();
    renderTabs();

    $('exam-level').textContent = exam.level;
    $('exam-title').textContent = exam.title;
    $('exam-subtitle').textContent = exam.subtitle;
    $('passage-title').textContent = exam.reading.title;
    $('passage-text').textContent = exam.reading.text;

    const box = $('questions');
    box.replaceChildren();
    selects = exam.reading.questions.map(q => {
      const item = el('div', null, 'q-item');
      item.append(el('p', q.prompt, 'q-text'));
      const select = document.createElement('select');
      select.setAttribute('aria-label', q.prompt);
      const blank = el('option', 'Choose an answer…');
      blank.value = '';
      select.append(blank);
      q.options.forEach(opt => {
        const o = el('option', opt);
        o.value = opt;
        select.append(o);
      });
      select.addEventListener('change', () => {
        select.classList.remove('correct', 'wrong');
        const note = item.querySelector('.q-note');
        if (note) note.remove();
        $('result').hidden = true;
        if (remaining === exam.timeLimit) startTimer();
      });
      item.append(select);
      box.append(item);
      return { question: q, select, item };
    });

    $('result').hidden = true;
    const best = S.exams[exam.id]?.best;
    $('best-score').textContent = best != null ? `Best score: ${best}/${exam.reading.questions.length}` : 'No score yet';

    $('writing-prompt').textContent = exam.writing.prompt;
    const tips = $('writing-tips');
    tips.replaceChildren();
    exam.writing.tips.forEach(t => tips.append(el('span', `💡 ${t}`, 'tip')));
    $('word-goal').textContent = `Goal: ${exam.writing.minWords}+ words`;
    $('writing').value = S.drafts[exam.id] || '';
    updateWriting();
  }

  /* ---------- Checking ---------- */
  $('check').addEventListener('click', () => {
    let score = 0;
    let reading = 0, readingTotal = 0, language = 0, languageTotal = 0;

    selects.forEach(({ question, select, item }) => {
      const ok = select.value === question.answer;
      if (ok) score++;
      if (question.section === 'Reading') { readingTotal++; if (ok) reading++; }
      else { languageTotal++; if (ok) language++; }

      select.classList.toggle('correct', ok);
      select.classList.toggle('wrong', !ok && select.value !== '');
      let note = item.querySelector('.q-note');
      if (!note) { note = el('p', null, 'q-note'); item.append(note); }
      note.className = `q-note ${ok ? 'good' : 'bad'}`;
      note.textContent = ok ? `✓ ${question.explanation}`
        : select.value ? `✗ Correct answer: ${question.answer}. ${question.explanation}`
        : `Choose an answer. Hint: ${question.explanation}`;
    });

    const total = exam.reading.questions.length;
    const pct = Math.round(score / total * 100);
    $('result-score').textContent = `${score}/${total}`;
    $('result-detail').textContent = `${pct}% · Reading: ${reading}/${readingTotal} · Language: ${language}/${languageTotal} · `
      + (pct === 100 ? 'Perfect! 🎉' : pct >= 70 ? 'Great work! 👏' : 'Review the explanations and try again 💪');
    $('result').hidden = false;

    const previous = S.exams[exam.id]?.best ?? -1;
    if (score > previous) {
      S.exams[exam.id] = { best: score, total, date: Lab.today() };
      Lab.save();
      renderTabs();
      $('best-score').textContent = `Best score: ${score}/${total}`;
      if (score === total) { Lab.confetti(60); Lab.toast('Perfect exam score! 🏆', '🎉'); }
      else if (previous >= 0) Lab.toast(`New best score: ${score}/${total} ⭐`, '📈');
    }
    $('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  $('reset-exam').addEventListener('click', () => {
    stopTimer();
    remaining = exam.timeLimit;
    renderTimer();
    selects.forEach(({ select, item }) => {
      select.value = '';
      select.classList.remove('correct', 'wrong');
      item.querySelector('.q-note')?.remove();
    });
    $('result').hidden = true;
    delete S.drafts[exam.id];
    $('writing').value = '';
    Lab.save();
    updateWriting();
    Lab.toast('Exam reset — good luck! 🍀');
  });

  /* ---------- Writing task ---------- */
  $('writing').addEventListener('input', () => {
    if (remaining === exam.timeLimit) startTimer();
    S.drafts[exam.id] = $('writing').value;
    Lab.save();
    updateWriting();
  });

  function updateWriting() {
    const text = $('writing').value;
    const cleaned = text.trim();
    const words = cleaned ? cleaned.split(/\s+/).length : 0;
    const goal = exam.writing.minWords;
    $('word-count').textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
    $('word-fill').style.width = `${Math.min(100, Math.round(words / goal * 100))}%`;

    const lower = text.toLowerCase();
    const hasLinkers = /however|moreover|therefore|although|in addition|on the other hand|because|finally|furthermore/.test(lower);
    const structured = exam.writing.kind === 'email'
      ? /\bdear\b/.test(lower) && /(yours sincerely|yours faithfully|kind regards|best regards)/.test(lower)
      : /(in my opinion|in my view|i believe|nowadays)/.test(lower) && /(in conclusion|to conclude|overall|finally)/.test(lower);

    const items = [
      [`At least ${goal} words (${words}/${goal})`, words >= goal],
      ['Use linking words to connect ideas', hasLinkers],
      [exam.writing.kind === 'email' ? 'Formal greeting and closing' : 'Clear opinion and conclusion', structured]
    ];
    const list = $('checklist');
    list.replaceChildren();
    items.forEach(([label, done]) => {
      const li = el('li', label, done ? 'checked' : '');
      list.append(li);
    });
  }

  /* ---------- Init ---------- */
  loadExam(EXAMS[0]);
})();
