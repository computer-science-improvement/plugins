# course-creator

A skill for **Claude Cowork** that generates a complete set of university course materials: the work program (`.docx`), an introduction block, lectures with NotebookLM-ready video scripts, Coursera-style text content for an online platform, control questions, homework, and practical sessions.

> **Purpose.** Automate the production of consistent educational materials in a **flipped-classroom** format (4 short videos + text block + in-class Q&A).
> **Audience.** University lecturers running courses in any discipline.
> **Default style.** Professional / clean / technical — no cartoonish elements, aiming for the look-and-feel of Stripe Docs or Apple Keynote.

---

## Table of contents

- [Quick start](#quick-start)
- [What the skill generates](#what-the-skill-generates)
- [Requirements](#requirements)
- [Installation](#installation)
- [How to invoke](#how-to-invoke)
- [Repository structure](#repository-structure)
- [Development & contributions](#development--contributions)
- [Versions](#versions)
- [License & contact](#license--contact)

---

## Quick start

1. Download the latest `.skill` file from [`dist/`](./dist/).
2. Drag it into the Claude Cowork window.
3. Click **Save skill** in the file card.
4. Tell Claude in chat:
   > *Створи курс «Лінійна алгебра» на 14 лекцій + 4 практичних. Аудиторія — 1 курс ІТ-спеціальностей.*
5. The skill activates automatically and walks you through the full workflow.

---

## What the skill generates

For each subject, the following structure is produced:

```
{Subject name}/
├── Робоча_програма.docx              ← work program (for the department)
├── Стиль_візуалізації.md             ← shared style guide for all videos
├── Вступ/                            ← optional onboarding block
│   ├── Структура.md
│   ├── Текстовий_контент.md
│   ├── Video_1_Welcome.md            ← NotebookLM source
│   └── Video_2_How_Course_Works.md
├── Лекція 1/                         ← one folder per lecture
│   ├── Структура.md                  ← module navigator
│   ├── Текстовий_контент.md          ← Coursera-style text
│   ├── Video_1_*.md                  ← 4 video scripts (4–5 min each)
│   ├── Video_2_*.md
│   ├── Video_3_*.md
│   ├── Video_4_*.md
│   ├── Контрольні_питання.md         ← self-check
│   ├── Домашнє_завдання.md           ← for students
│   └── Розв'язки.md                  ← for the lecturer
├── Лекція 2/
├── ...
└── Практичне 1/                      ← one folder per practical session
    ├── Структура.md
    ├── Завдання.md
    └── Розв'язки.md
```

> **Note on file names.** Folders and files use Ukrainian names by design — they end up in the lecturer's working directory and the structure is meaningful in Ukrainian. Documentation and source code are in English.

### Skill commands

The skill is organized around 7 conceptual commands. Claude treats them as workflow stages, and you trigger them via natural-language phrases:

| Command                    | When to use                                | Example trigger phrase                                                |
| -------------------------- | ------------------------------------------ | --------------------------------------------------------------------- |
| `create-course-skeleton`   | Start a new subject                        | *Створи курс «Дискретна математика» на 12 лекцій*                     |
| `create-syllabus`          | Generate a work program from scratch       | *Згенеруй робочу програму для курсу X*                                |
| `import-syllabus`          | Convert an existing program into `.docx`   | *Імпортуй цю робочу програму…*                                        |
| `create-intro`             | Add an onboarding block                    | *Створи блок Вступ для курсу X*                                       |
| `create-lecture N`         | Generate one lecture's materials           | *Створи Лекцію 3 для X на тему "…"*                                   |
| `create-practical N`       | Generate a practical session               | *Створи Практичне 2 для X*                                            |
| `update-style`             | Change the visual style of a course        | *Зміни стиль курсу X — додай більше mathematical-стилістики*          |

---

## Requirements

- **Claude Desktop App** with **Cowork** mode enabled. The skill does not work in the claude.ai web version.
- **Node.js 18+** with the `docx` package — needed to generate `Робоча_програма.docx`. The Cowork sandbox provides this by default. If you run the scripts outside Cowork: `npm install docx`.
- **NotebookLM account** (https://notebooklm.google.com) — to generate the actual videos from the prepared scripts. Free tier works.

---

## Installation

### Option 1: End user (recommended)

Download the `.skill` file from [`dist/`](./dist/) → drag into Claude Cowork → click **Save skill**.

### Option 2: Developer / contributor

```bash
git clone <repo-url>
cd plugins/course-creator

# The skill works as-is — Claude Cowork looks for skills in specific directories.
# If you want to repackage after edits, use package_skill.py from the skill-creator skill:
cd /path/to/claude-skill-creator/
python -m scripts.package_skill /path/to/course-creator /path/to/output/
```

---

## How to invoke

The skill is triggered by **natural language** on key phrases. You don't need to remember special commands — just write to Claude the way you'd brief a colleague.

### Example requests

```text
"Створи курс «Алгоритми та структури даних» на 15 лекцій + 5 практичних.
 Аудиторія — 1-2 курс комп. спеціальностей, 3 ECTS."
```

```text
"Згенеруй Лекцію 7 для курсу X на тему «Алгоритми сортування».
 Ключові поняття: bubble sort, insertion sort, merge sort, quick sort."
```

```text
"Створи Практичне 3 для курсу Y — реалізація бінарного дерева пошуку."
```

```text
"Додай блок Вступ для курсу X — лектор Іван Петренко,
 інструменти Python + VS Code + LeetCode."
```

Claude automatically activates the skill, asks clarifying questions if needed, and generates all files in your working folder.

### Explicit slash-trigger

If you prefer an explicit trigger, type `/course-creator` — this invokes the skill directly without relying on keyword matching.

---

## Repository structure

```
course-creator/
├── README.md                              ← this file
├── SKILL.md                               ← main skill file with description & workflow
├── references/                            ← detailed guides for each command
│   ├── syllabus.md                        ← how to generate the work program
│   ├── intro.md                           ← how to write the Вступ block
│   ├── lecture.md                         ← lecture structure (9 files)
│   ├── practical.md                       ← practical session structure (3 files)
│   └── style_guide.md                     ← rules for the style guide file
├── scripts/
│   └── generate_syllabus_docx.js          ← Node.js script for .docx generation
├── assets/
│   └── Стиль_візуалізації.template.md     ← universal style guide template
└── dist/
    └── course-creator-v1.0.0.skill        ← ready-to-install artifact
```

---

## Development & contributions

The skill follows the **progressive disclosure** principle:

1. **Metadata** (frontmatter of `SKILL.md`) — always in Claude's context (~100 words).
2. **Body of SKILL.md** — loaded when the skill triggers (< 500 lines).
3. **References** — loaded only when Claude needs a specific procedure.

This lets you add new commands and templates without bloating the context window.

### Adding a new command

1. Document the command in `SKILL.md` (section "Commands and their flow").
2. Create a new file in `references/` with the detailed procedure.
3. Add a pointer to your reference in the "How to read the references" table in `SKILL.md`.
4. If the command generates files, add a template under `assets/` as needed.
5. Repackage the `.skill` artifact via `package_skill.py` from the `skill-creator` skill.

### Changing the default style guide

Edit `assets/Стиль_візуалізації.template.md`. The updated template is used on the next `create-course-skeleton` run.

### Changing lecture structure

Edit `references/lecture.md`. Changes apply to every new lecture created after the update.

---

## Versions

| Version   | Date       | Changes                                                                  |
| --------- | ---------- | ------------------------------------------------------------------------ |
| **1.0.0** | 2026-05-27 | First public release. 7 commands, full workflow, professional style.     |

---

## License & contact

Internal tooling. For questions and proposals, contact **Valentyn Tupota** (gm.tupota.valik@gmail.com).
