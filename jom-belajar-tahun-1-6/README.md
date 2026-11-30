# Jom Belajar

A catch-up learning web app for primary students who are behind their class. It comes in two versions built from the same code and lessons:

- **Named version** (`jom-belajar/`) for three students:

  | Student | Year | Curriculum |
  |---|---|---|
  | Uwais Fateeh | Tahun 1 | Kurikulum Persekolahan 2027 (KP2027) |
  | Hanees Sumayyah | Tahun 4 | KSSR Semakan |
  | Umar Farooq | Tahun 6 | KSSR Semakan |

- **Year-picker version** (`jom-belajar-tahun-1-6/`) with no names: the first page asks the child to pick Tahun 1 to 6.

Subjects: Bahasa Melayu, English, Matematik (in BM), Pendidikan Islam, plus Sains Dwibahasa (BM/English) for Tahun 2 to 6. Under KP2027, Tahun 1 has no separate Sains: it is part of the integrated subject **Alam dan Manusia**, which Tahun 1 gets instead.

There are lessons for all six years (about 270 chapters), so both versions use the full set.

## What it does

- **One link, pick your role.** The first page shows each student, plus *Cikgu / Ibu Bapa* (PIN protected, default `1234`).
- **Placement check.** A short adaptive check for each subject. If a student gets half or more wrong, it drops to the year below (for example Tahun 4 → Tahun 3) and adds foundation chapters ("Asas dahulu") to that student's path.
- **Every chapter has five tabs:**
  - Peta Minda: an animated mindmap that grows branch by branch, with several examples per topic.
  - Nota: the learning standards the chapter covers, then fuller notes, each with several varied examples and a tip.
  - Belajar: a step-by-step SVG animation with narration, play/pause, replay and 🐢 slow speed.
  - Main: memory cards, balloon pop and sorting games.
  - Kuiz: no time limit. Each attempt draws a different mix from a larger question bank.
- **Reward arcade.** Finishing a quiz, review or placement check earns a ticket. Each ticket plays one 45-second game: Roket Bintang, Lompat Katak, Kereta Laju or Pop Gelembung. Best scores are kept.
- **💡 Bantu Saya (Recall)** is always on screen. It gives help in five steps: read aloud → hint → animated worked example → slow re-teach → back-step to an earlier skill. Using it never costs stars, and any question it was used on comes back in review.
- **Mastery and review.** A chapter counts as mastered after passing its quiz (80% or more) on 3 different days. Missed or Recall-assisted questions come back after 1, 3 and 7 days.
- **Motivation.** Stars, badges, a forgiving streak (one missed day does not reset it), and a knowledge tree that grows a leaf for every chapter. Wrong answers get a gentle response: no red crosses and no buzzer.
- **Accessibility.** Built tablet-first, with large tap targets. It reads aloud in BM, English and Arabic (Web Speech API), with an easy-read font, large text, high contrast and reduced-motion options. Tahun 1 questions are read aloud automatically.
- **Teacher dashboard.** For each student it shows:
  - minutes this week
  - chapters mastered per subject
  - estimated PBD TP level
  - placement result
  - 5 weakest chapters
  - where they pressed *Bantu Saya* most
  - which animations they replayed most

  It also has a weekly report (print, copy or WhatsApp) and lets you assign chapters to a student.

## Students on different devices

Progress is saved on each device in the browser. To see a student's progress on your own device:

1. On the student's device: ⚙ Tetapan → **Buat kod kemajuan**, then send the code (e.g. by WhatsApp).
2. On your device: Cikgu / Ibu Bapa → paste the code under **Import kod kemajuan**.

Chapter assignments are saved on the device where you make them, so assign chapters on the student's own device.

## Hosting

It is a static site. To get a public link, put either app folder on any static host (GitHub Pages, Netlify, etc.). To try it locally:

```
cd jom-belajar && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing content

`jom-belajar/` is the source for both versions. Edit lessons here, then run `python3 build.py` to update `jom-belajar-tahun-1-6/` and the single-file copies (`jom-belajar-satu-fail.html` and `jom-belajar-tahun-1-6-satu-fail.html`).

Who appears on the first page is set in `config.js`: names, years and colours.

All lessons are plain data, so no code changes are needed:

- `data-t1.js` to `data-t6.js` hold the chapters.
- `plus-*.js` files deepen them. Each `X(year, subject, chapterIndex, {...})` call adds learning standards (`sp`), notes (`nota: [[title, explanation, [examples], tip]]`), extra mindmap examples (`ex`) and more questions (`q`) to an existing chapter.

Each chapter looks like this:

```js
{ t: 'Title',
  n: [['Mindmap label', 'Explanation', 'Example'], ...],
  a: ['animationTemplate', { ...params }],
  q: [['Question', ['option A', 'option B', ...], correctIndex, 'Hint', 'Explanation'], ...],
  p: [['left', 'right'], ...],                          // memory game pairs (optional)
  s: { b: ['Bin 0', 'Bin 1'], it: [['emoji', 'label', 0 or 1], ...] },  // sorting game (optional)
  g: ['generator', { ...params }] }                     // unlimited Matematik questions (optional)
```

For Sains, write each string as `'Bahasa Melayu||English'`.

Animation templates are in `anim.js`:

- `count`, `groups`, `numline`, `place`, `column`
- `frac`, `percent`, `clock`, `bars`, `angle`, `coord`
- `blend`, `trace`, `sentence`, `pairs`, `cards`
- `cycle`, `steps`, `timeline`, `orbit`, `sort`

Maths generators are in `gen.js`.

Chapter lists follow the KSSR Semakan and KP2027 structure as closely as was possible without the official DSKP documents. Check them against your school's DSKP and textbook and adjust as needed. The TP levels in the dashboard are an estimate from activity in the app, not an official PBD assessment.

Islamic content uses icons, step cards, timelines and text only, with no images of prophets or other living beings.
