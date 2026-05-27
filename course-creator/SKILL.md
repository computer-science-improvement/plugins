---
name: course-creator
description: Generate complete modular online course materials for a university subject — syllabus (Робоча програма), introduction block, per-lecture content (4 video scripts for NotebookLM, text block, control questions, homework, reference solutions), and practical sessions. Use this skill whenever the user requests to create a course, add a lecture or practical, generate a syllabus, build educational materials, or asks for "робоча програма", "створи курс", "додай лекцію N", "згенеруй вступ", "матеріали для практичного", "create course", "generate lecture", or any similar request to produce structured university-level educational content. Always invoke this skill when the user mentions creating a course, lecture, practical session, or syllabus — even if they phrase it informally or partially.
---

# Course Creator

A skill for generating complete university course materials in a modular **flipped-classroom** format: short videos (scripted for NotebookLM), text content for an online platform, control questions, homework, and reference solutions. Designed primarily for Ukrainian-language university courses, but adaptable to other languages.

## Why this skill exists

Lecturers building modern hybrid/online courses need to produce a lot of materials per subject:
- Робоча програма (administrative document)
- Style guide for visual consistency across all videos
- Introduction block onboarding students to the course
- Per-lecture content: video scripts, text blocks, assignments
- Per-practical content: tasks and solutions

Doing this manually for every lecture is error-prone, slow, and produces inconsistent results. This skill provides:
- A **stable folder structure** that scales across multiple subjects
- **Templates and writing guides** so every file follows the same pattern
- **A docx generator** for the Робоча програма (administrative documents demand .docx)
- A **professional style guide** (`Стиль_візуалізації.md`) ensuring visual consistency for NotebookLM video generation

The user is the lecturer; output files end up on an online learning platform (Coursera-style) plus printed copies for kafedra.

## Output folder structure

The skill produces and maintains the following structure:

```
{Working folder}/
└── {Subject}/                          ← one folder per subject
    ├── Робоча_програма.docx            ← syllabus (administrative)
    ├── Стиль_візуалізації.md           ← visual/narrative style guide for all videos
    ├── Вступ/                          ← optional onboarding block
    │   ├── Структура.md
    │   ├── Текстовий_контент.md
    │   ├── Video_1_Welcome.md
    │   └── Video_2_How_Course_Works.md
    ├── Лекція 1/                       ← one folder per lecture
    │   ├── Структура.md                ← module overview (navigator)
    │   ├── Текстовий_контент.md        ← text block for platform (Coursera-style)
    │   ├── Video_1_*.md                ← 4 video scripts for NotebookLM
    │   ├── Video_2_*.md
    │   ├── Video_3_*.md
    │   ├── Video_4_*.md
    │   ├── Контрольні_питання.md       ← self-check questions
    │   ├── Домашнє_завдання.md         ← graded homework for students
    │   └── Розв'язки.md                ← reference solutions (lecturer-only)
    ├── Лекція 2/
    ├── ... (one folder per lecture)
    ├── Практичне 1/                    ← one folder per practical
    │   ├── Структура.md
    │   ├── Завдання.md                 ← practical tasks (for students)
    │   └── Розв'язки.md                ← reference solutions
    └── Практичне N/
```

## Commands and their flow

The skill exposes the following commands. Each one is invoked when the user requests it. Commands are designed to be **independent** — the user runs them step by step, reviewing output as they go.

| Command                   | When to use                                                    | Output                                                |
| ------------------------- | -------------------------------------------------------------- | ----------------------------------------------------- |
| `create-course-skeleton`  | Start a new subject                                            | Subject folder + style guide                          |
| `create-syllabus`         | Generate Робоча_програма.docx from scratch                     | One .docx file at subject root                        |
| `import-syllabus`         | User has an existing syllabus to convert                       | One .docx file at subject root                        |
| `create-intro`            | Add introduction block (welcome + tools setup) — optional      | Folder `Вступ/` with 4 files                          |
| `create-lecture N`        | Generate one lecture's full materials                          | Folder `Лекція N/` with 9 files                       |
| `create-practical N`      | Generate one practical session                                 | Folder `Практичне N/` with 3 files                    |
| `update-style`            | Adjust subject's visual/narrative style                        | Edits `Стиль_візуалізації.md`                         |

> **Important.** The skill is **conversational** — for each command, gather missing details from the user before generating. Never silently guess subject metadata, lecture topics, or audience level.

## Typical workflow

1. **Skeleton.** User says "Створи курс по [Subject] на N лекцій + M практичних". Run `create-course-skeleton`: ask clarifying questions (audience level, language, ECTS credits), create the subject folder, copy the style guide template.

2. **Syllabus.** Either:
   - `create-syllabus` — generate from scratch by asking the user about topics, modules, assessment criteria. Save as .docx.
   - `import-syllabus` — user provides existing program (text/markdown/pdf path); the skill parses, restructures, and saves as .docx.

3. **Intro (optional).** If the user requests it: `create-intro` builds the `Вступ/` block.

4. **Lectures.** One at a time: `create-lecture 1`, `create-lecture 2`, … User provides topic + key concepts for each. The skill generates all 9 files following templates.

5. **Practicals.** Similar: `create-practical 1`, ... per practical session.

## How to read the references

Each command's full procedure lives in a corresponding reference file. **Read the relevant reference before generating any files** — it contains the exact structure each file must follow, the writing tone, and the NotebookLM prompts.

| Reference file                       | When to read                                                |
| ------------------------------------ | ----------------------------------------------------------- |
| `references/syllabus.md`             | Before `create-syllabus` or `import-syllabus`               |
| `references/intro.md`                | Before `create-intro`                                       |
| `references/lecture.md`              | Before `create-lecture N`                                   |
| `references/practical.md`            | Before `create-practical N`                                 |
| `references/style_guide.md`          | Before `update-style` or to understand visual standards     |

## Universal principles (apply to every command)

These cross-cutting principles ensure consistency:

### Information gathering

Before generating anything, collect from the user:

- **Subject name** (Ukrainian, e.g. «Алгоритми та структури даних»)
- **Subject name in English** (for English term inserts and metadata)
- **Number of lectures** (typical: 12–18)
- **Number of practicals** (typical: 3–7)
- **Audience level**: school / 1-2 course / 3-4 course / master's / olympiad
- **Language of instruction** (default: Ukrainian with English terms in parentheses)
- **ECTS credits / total hours** (typical: 3 ECTS = 90 hours)

If the user provides only partial info, ask for the rest before running the command. Use AskUserQuestion for multi-choice fields, free-form follow-up for open questions.

### Style consistency

Every subject gets its own `Стиль_візуалізації.md` (copied from `assets/Стиль_візуалізації.template.md`). All video files reference this style guide explicitly via a short anchor section and a "СТИЛЬ ВІДЕО" block in their NotebookLM prompt.

The default style is **professional · clean · technical**:
- Dark navy `#0D1B2A` background, orange `#FF6B35` accent
- Sans-serif (Inter / SF Pro), JetBrains Mono for code
- Real screenshots, technical diagrams (Excalidraw clean mode)
- Calm, authoritative narration (~150–160 wpm)
- No motivational speech, no cartoonish characters, no podcast format

If the subject is non-CS (e.g., humanities), the lecturer can edit the style file via `update-style` — but the default is suitable for STEM disciplines.

### File naming

Use exactly these names — they are referenced throughout the templates:

| File                          | Notes                                                |
| ----------------------------- | ---------------------------------------------------- |
| `Робоча_програма.docx`        | Underscore, .docx                                    |
| `Стиль_візуалізації.md`       | Underscore, .md                                      |
| `Структура.md`                | Inside each lecture/practical/intro folder           |
| `Текстовий_контент.md`        | For platform                                         |
| `Video_N_{Slug}.md`           | Slug in Latin: `Video_1_What_is_Algorithm.md`        |
| `Контрольні_питання.md`       | Self-check                                           |
| `Домашнє_завдання.md`         | For students                                         |
| `Розв'язки.md`                | For lecturer; apostrophe in name                     |
| `Завдання.md`                 | Practical tasks                                      |

Folder names: `Вступ/`, `Лекція N/`, `Практичне N/` (Cyrillic, with space and number).

### Module ↔ lecture mapping

By default, **1 lecture = 1 module**, runnable in ~1 hour (35 min self-study + 25 min in-class Q&A). Each lecture's `Структура.md` describes this. If the user wants a different mapping (e.g., 2 lectures per module), confirm before generating.

### When syllabus is missing

If the user requests `create-lecture N` but no syllabus exists, **ask them what the lecture topic is** — don't fail. The skill works even without a syllabus, just one lecture at a time.

### Working with existing folders

Before creating files, check whether the target folder already exists. If it does:
- **For the same lecture** → ask whether to overwrite, append, or skip.
- **For a new lecture in an existing course** → proceed normally (just add the folder).

Never silently delete user data.

## Where to put output files

The skill writes to the **user's selected working folder** (mounted at the workspace root). Always use the path provided in the system's file-handling context. Never write to scratchpad/outputs unless explicitly asked — the user needs to see and edit these files directly.

If no working folder is available, prompt the user to select one via `mcp__cowork__request_cowork_directory`.

## Final delivery

After all commands complete, present the key files to the user via `mcp__cowork__present_files` so they can open them directly. Always list:
- The syllabus .docx (if created)
- The style guide .md
- The most recently generated lecture/practical folder

Don't dump every file — surface what the user just produced.

## Closing

This skill encodes a specific course-design philosophy (flipped classroom, modular video+text, professional aesthetic). If the user's needs diverge (e.g., they want monolithic lectures, different file split, or non-professional style), the skill's templates still serve as a starting point — but reasonably defer to the user's preferences when they conflict with defaults. Always confirm major structural changes before executing.
