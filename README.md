# Scratch Academy by GradeNext

**[Try it live: scratch.gradenext.com](https://scratch.gradenext.com)**

[![The project library in Scratch Academy](docs/scratch-academy.webp)](https://scratch.gradenext.com)

A complete **teaching system** for running Scratch classes for ages 7–12 —
not just a library of exercises. Everything is static HTML, CSS and vanilla
JavaScript: no build step, no dependencies, no backend. Drop it on any web
host (or GitHub Pages) and it runs.

---

## What it is

| | |
|---|---|
| **100 sessions** | 2 levels × 50, each a full 60-minute lesson plan |
| **Learn → Practice → Apply** | every session: study the blocks, pass a Recall Test, then a warm-up, a build and a boss build |
| **146 blocks** | every Scratch block with a moving example, a Listen button and real sound |
| **Scratch editor** | the full editor inside the site (`studio.html`), with steps, goals and "Check my game" |
| **Voice** | recorded American voice for lessons, and a built-in voice for the speak blocks (no outside service) |
| **1400 questions** | 14 per session, 10 in each Recall Test, with explanations |
| **49 concepts** | every Scratch block family, from first block to clones, lists and physics |
| **28 guided projects** | real Raspberry Pi / Code Club projects (CC BY-SA 4.0), 227 steps |
| **300 builds** | a warm-up, a build and a boss build for every session, checked automatically |
| **Assessment** | 3-level rubric per session, tutor notes, skills mastery map |
| **Parent reports** | printable report card and certificates |

### The learning loop

Content alone does not teach. Every session runs the same three stages, and
progress is tracked for each one:

1. **Learn** (`learn.html`) — the idea in plain language, then every new block
   with what it does, a copyable example and the mistake to avoid.
2. **Practice** (`quiz.html`) — a 10-question multiple-choice **Recall Test**
   drawn from a bank of 10+ per topic. Questions and options are reshuffled
   every attempt, each answer gets an explanation that teaches, and 7/10 is
   needed to pass.
3. **Apply** — the real build: a guided project or an exercise, opened
   directly in Scratch with the sprites already loaded.

The **Block Lab** shows all 146 blocks by category, which session teaches each
one, and which the student has already unlocked.

### The part that matters

Content is commoditised — anyone can collect Scratch projects. What makes a
tutoring business work is the **delivery system**, so every session ships with:

- a **minute-by-minute run sheet** (warm-up → objectives → I do → we do → you do → check → wrap)
- a **teaching script** — what the tutor actually says and demonstrates
- **misconceptions** children really have, each with the fix
- **check-for-understanding questions**, with answers
- **differentiation** — what to do if they are stuck, and if they finish early
- a **3-level rubric** (emerging / secure / mastered) for recording the outcome
- **homework** for every session

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Dashboard — continue where you left off, skills map, progress |
| `curriculum.html` | The 100-session scope & sequence, searchable and filterable |
| `learn.html?s=L1S24` | **Learn** — the idea, the new blocks, examples and pitfalls |
| `quiz.html?s=L1S24` | **Recall Test** — 10 MCQs, instant feedback, pass to unlock |
| `lesson.html?s=L1S24` | The lesson plan — **Tutor Mode** and **Student Mode** |
| `projects.html` | The Real Project Library (28 imported guided projects) |
| `exercise.html?ex=L1S1E` | The build page: story, steps and the editor button |
| `studio.html` | The Scratch editor in the page |
| `puzzles.html`, `flashcards.html` | Code puzzles and cards |
| `report.html` | Parent progress report, certificates, export/import |
| `blocklab.html` | Every Scratch block by category, with unlock tracking |
| `index-classic.html` | The original written curriculum (kept for reference) |

Every project and exercise opens **directly in Scratch with the sprites already
loaded** — six projects open a ready-made starter (sprites placed, no solution
code); the rest open the real project so every sprite is present.

## Student progress

Progress is per-student and stored in `localStorage`, so the platform works
offline and needs no server. Use **Reports → Export backup** to move a student
between devices or to keep an off-line record.

## Rebuilding the content

The 100 sessions live in `tools/course/sessions` and the boss builds in `tools/course/boss`:

```bash
node tools/course/build.mjs            # sessions -> the site
python3 tools/course/check.py --all    # plays every warm-up and build
python3 tools/course/boss.py L1S01     # plays a boss build
```

The older generators:

```bash
python3 tools/import_rpi.py      # re-import the CC BY-SA project library
python3 tools/build_content.py   # regenerate exercise .sb3 files + manifest
python3 tools/build_platform.py  # merge spine + concepts + content -> platform.js
```

### Source layout

```
tools/concepts.py        the teaching knowledge base (49 concepts) — edit to improve teaching
tools/blocks.py          the block reference (104 blocks: meaning, example, gotcha)
tools/questions.py       the MCQ bank (490 questions, 10+ per concept)
tools/spine.py           the 100-session curriculum scope & sequence
tools/build_platform.py  merges everything into assets/js/platform.js
tools/import_rpi.py      imports the Raspberry Pi / Code Club projects
tools/game_engine.py     Scratch .sb3 generator (blocks, sprites, verification)
tools/templates.py       15 parameterised game templates
tools/curriculum.py      exercise definitions for the generated pool
assets/js/gn-store.js    student profiles, progress, mastery (localStorage)
assets/js/gn-ui.js       shared UI helpers and header
```

To improve teaching quality, edit `tools/concepts.py` and re-run
`build_platform.py` — every lesson plan regenerates from it.

> Note: the embedded players and pre-loaded projects need the site to be
> **hosted** (they fetch `.sb3` files over the network). On GitHub Pages this
> works out of the box.

## Licence and attribution

The imported project library comes from the **Raspberry Pi Foundation /
Code Club** and is used under **CC BY-SA 4.0**; that material remains under
CC BY-SA 4.0. See [ATTRIBUTION.md](ATTRIBUTION.md). Raspberry Pi is a
trademark of the Raspberry Pi Foundation; this project is not endorsed by or
affiliated with the Foundation.
