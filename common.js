/* Muath's English Lab — shared storage, theme, and feedback helpers */
const Lab = (() => {
  const KEY = 'mel.state.v1';
  const defaults = {
    theme: null,          // null = follow system preference
    solved: {},           // lessonId -> { attempts, firstTry, at }
    saved: [],            // bookmarked lesson IDs
    missed: [],           // lesson IDs with at least one wrong answer
    quizMode: false,
    xp: 0,
    answers: 0,
    correct: 0,
    streak: { date: '', days: 0 },
    exams: {},            // examId -> { best, total, date }
    drafts: {}            // examId -> writing draft
  };

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return {
        ...defaults,
        ...raw,
        solved: raw.solved || {},
        saved: Array.isArray(raw.saved) ? raw.saved : [],
        missed: Array.isArray(raw.missed) ? raw.missed : [],
        streak: { ...defaults.streak, ...(raw.streak || {}) },
        exams: raw.exams || {},
        drafts: raw.drafts || {}
      };
    } catch {
      return structuredClone(defaults);
    }
  }

  const state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage may be disabled */ }
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function touchStreak() {
    const t = today();
    if (state.streak.date === t) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak.days = state.streak.date === yesterday ? state.streak.days + 1 : 1;
    state.streak.date = t;
    save();
  }

  function effectiveTheme() {
    if (state.theme) return state.theme;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme() {
    const theme = effectiveTheme();
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.title = theme === 'dark' ? 'Light mode' : 'Dark mode';
    });
  }

  function initTheme() {
    applyTheme();
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (!state.theme) applyTheme();
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.theme = effectiveTheme() === 'dark' ? 'light' : 'dark';
        save();
        applyTheme();
        toast(state.theme === 'dark' ? 'Dark mode on 🌙' : 'Light mode on ☀️');
      });
    });
  }

  let toastTimer;
  function toast(message, icon = '✨') {
    let node = document.getElementById('toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'toast';
      node.className = 'toast';
      node.setAttribute('role', 'status');
      document.body.append(node);
    }
    node.textContent = `${icon}  ${message}`;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 3200);
  }

  function confetti(count = 36) {
    const colors = ['#635bff', '#ff6b6b', '#10b981', '#f59e0b', '#ec4899'];
    for (let i = 0; i < count; i++) {
      const bit = document.createElement('span');
      bit.className = 'confetti';
      bit.style.left = `${15 + Math.random() * 70}%`;
      bit.style.top = `${8 + Math.random() * 18}%`;
      bit.style.background = colors[i % colors.length];
      bit.style.setProperty('--dx', `${(Math.random() - .5) * 280}px`);
      bit.style.animationDelay = `${Math.random() * .25}s`;
      document.body.append(bit);
      bit.addEventListener('animationend', () => bit.remove());
    }
  }

  return { state, save, load, today, touchStreak, initTheme, applyTheme, toast, confetti, defaults };
})();
