# Jom Belajar

A catch-up learning web app for three primary students who are behind their class:

| Student | Year | Curriculum |
|---|---|---|
| Uwais Fateeh | Tahun 1 | Kurikulum Persekolahan 2027 (KP2027) |
| Hanees Sumayyah | Tahun 4 | KSSR Semakan |
| Umar Farooq | Tahun 6 | KSSR Semakan |

Subjects: Bahasa Melayu, English, Matematik (in BM), Pendidikan Islam, plus Sains Dwibahasa (BM/English) for Tahun 4 and 6. Under KP2027, Tahun 1 has no separate Sains: it is part of the integrated subject **Alam dan Manusia**, which Uwais gets instead.

## What it does

- **One link, pick your role.** The first page shows each student, plus *Cikgu / Ibu Bapa* (PIN protected, default `1234`).
- **Placement check.** A short adaptive check for each subject. If a Tahun 4 or 6 student gets half or more wrong, it drops to the year below (T4 → T1, T6 → T4) and adds foundation chapters ("Asas dahulu") to that student's path.
- **Every chapter has four tabs:**
  - Peta Minda: an animated mindmap that grows branch by branch.
  - Belajar: a step-by-step SVG animation with narration, play/pause, replay and 🐢 slow speed.
  - Main: memory cards, balloon pop and sorting games.
  - Kuiz: no time limit.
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

It is a static site with no build step. To get a public link, put this folder on any static host (GitHub Pages, Netlify, etc.). To try it locally:

```
cd jom-belajar && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing content

All lessons are plain data in `data-t1.js`, `data-t4.js` and `data-t6.js`, so no code changes are needed. Each chapter looks like this:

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
