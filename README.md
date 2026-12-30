# Muath's English Lab 📚

An interactive, static English-learning site published with GitHub Pages at
[https://muathcherki.github.io/](https://muathcherki.github.io/).

## Features

- **44 interactive lessons** across Grammar, Vocabulary, Writing and Speaking with instant answer feedback and explanations
- **Learn Library** (`library.html`) indexing 53 topics from the Learn section of [My Teacher Nabil](https://myteachernabil.com/), with topic maps, search, category/book filters and links to the original guides
- **Search & filters** by category, level, unsolved lessons, saved lessons, and lessons to review
- **Quiz mode** hides the rule and example until you answer, for active recall
- **Progress tracking** (solved lessons, accuracy, day streak, XP, course progress bar) saved in `localStorage`
- **Light / dark theme** toggle that follows your system preference by default
- **Two timed Bac practice exams** with countdown timer, instant marking, explanations, best-score tracking, and a writing task with live word count and self-check checklist
- **Keyboard shortcuts**: `/` focuses search, `Esc` leaves search
- Fully responsive, zero dependencies, no build step

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Lessons page |
| `library.html` | Learn Library page |
| `exams.html` | Bac practice exams page |
| `styles.css` | Shared design system (colors, themes, layout, animations) |
| `data.js` | All lessons and exams — edit this to add content |
| `library-data.js` | Learn Library catalog (titles, topic maps, source links) |
| `common.js` | Storage, theme, toast and confetti helpers |
| `app.js` | Lessons page behaviour |
| `library.js` | Learn Library behaviour |
| `exam.js` | Exams page behaviour |
| `favicon.svg` | Site icon |

## Adding a lesson

Append an object to `LESSONS` in `data.js`:

```js
{
  id: 'unique-id',
  category: 'Grammar',          // Grammar | Vocabulary | Writing | Speaking
  level: 'B1',                  // A2 | B1 | B2
  title: 'Lesson title',
  rule: 'Short explanation.',
  example: 'Example sentence.',
  question: 'Fill in the blank ___?',
  options: ['a', 'b', 'c'],
  answer: 1,                    // zero-based index into options
  explanation: 'Why the answer is correct.'
}
```

Everything — counts, filters, progress and search — updates automatically.

## Adding an exam

Append an object to `EXAMS` in `data.js` with `id`, `title`, `level`, `subtitle`,
`timeLimit` (seconds), `reading.questions` (`{ id, section, prompt, options, answer, explanation }`,
where `answer` is the exact option string), and `writing` (`{ kind: 'essay' | 'email', prompt, minWords, tips }`).

## Local preview

```bash
python -m http.server 8000
# open http://localhost:8000
```

Pushing to `main` deploys automatically via `.github/workflows/static.yml`.
