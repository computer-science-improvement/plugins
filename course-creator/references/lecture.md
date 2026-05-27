# Reference: Lecture block (`Лекція N/`)

This reference governs the `create-lecture N` command. The output is a folder `Лекція N/` inside the subject's directory, containing exactly **9 files**.

## Required files in Лекція N/

| File                          | Type      | Length         | Purpose                                                    |
| ----------------------------- | --------- | -------------- | ---------------------------------------------------------- |
| `Структура.md`                | Navigator | ~150 lines     | Module overview, timecodes, NotebookLM instructions        |
| `Текстовий_контент.md`        | Platform  | ~250 lines     | Coursera-style text block, ~15-20 min reading              |
| `Video_1_{Slug}.md`           | Source    | ~150 lines     | NotebookLM source for video 1 (4-5 min)                    |
| `Video_2_{Slug}.md`           | Source    | ~150 lines     | NotebookLM source for video 2 (4-5 min)                    |
| `Video_3_{Slug}.md`           | Source    | ~150 lines     | NotebookLM source for video 3 (4-5 min)                    |
| `Video_4_{Slug}.md`           | Source    | ~150 lines     | NotebookLM source for video 4 (4 min)                      |
| `Контрольні_питання.md`       | For student | ~30 lines    | 6-10 self-check questions                                  |
| `Домашнє_завдання.md`         | For student | ~50 lines    | 3 graded homework tasks                                    |
| `Розв'язки.md`                | Lecturer  | ~80 lines      | Reference solutions to homework (lecturer-only)            |

## Information to gather before generating

For each lecture, ask the user:

1. **Тема лекції** (Ukrainian)
2. **Англійський відповідник** теми
3. **Ключові поняття** (3-7 термінів)
4. **Контекст** — попередні теми, на які спирається, і наступні, до яких готує
5. **4 теми відео** (the lecture is split into 4 short videos):
   - Video 1: introduce the concept / hook (4-5 min)
   - Video 2: most engaging real-world examples (5 min)
   - Video 3: deeper / formal exposition (4-5 min)
   - Video 4: synthesis / motivation / outlook (4 min)

   If the user doesn't have 4 specific topics, propose them based on the lecture's theme and confirm.

6. **Стиль прикладів** (CS, math, humanities, etc.) — defaults to whatever the subject's `Стиль_візуалізації.md` says.

## Structure of each file

### Структура.md

Same shape as `Вступ/Структура.md` (see `intro.md`). Contains:

- Lecture metadata (тема, обсяг, місце в програмі)
- Концепція модуля (flipped classroom explanation)
- Цілі модуля (4-6 learning outcomes)
- Загальний тайм-код (table: format / duration / topic)
- План відеолекцій (one block per video: file, duration, goal, tone)
- Інструкція NotebookLM (steps 1-6)
- План текстового блоку (table)
- План аудиторної частини (20-25 min breakdown)
- Список файлів модуля
- Робочий процес (6 steps)

### Текстовий_контент.md

Same shape as `Вступ/Текстовий_контент.md`. Contains:

- Title + reading time estimate
- "Як проходити цей блок" (5 steps)
- Зміст (table of contents with anchors)
- **Розділ A** — theoretical foundation (definitions, properties)
- **Розділ B** — methods / techniques / variants
- **Розділ C** — efficiency / examples / pitfalls
- **Резюме модуля**
- Closing quote or transition to next lecture

Use `> quote blocks` for callouts (definitions in blue, anti-patterns in red, etc. — these render as blockquotes on most platforms).

### Video_N_{Slug}.md

Each video file is a complete NotebookLM source document. Required sections:

1. **Title** — `# Відео N. {Title}`
2. **One-line description** as a blockquote
3. **Метадані** (table: курс, модуль, номер, тривалість, аудиторія, стиль, мова)
4. **Стиль (короткий якір)** — blockquote referencing `Стиль_візуалізації.md`
5. **Мета відео**
6. **Що має знати глядач після перегляду** (4-5 numbered points)
7. **Сценарій (приблизний хронометраж)** — broken by timestamp ranges (0:00–0:30, 0:30–1:30, etc.)
8. **Опорні факти та цифри** — bullet list of concrete data
9. **Запитання для самоперевірки** (3-4 questions)
10. **Промпт для NotebookLM** — fenced code block, ready to copy-paste
11. **Опціональні візуальні підказки** — slide-by-slide visual guidance

#### NotebookLM prompt structure

The prompt inside the code block must include:

```
СТРУКТУРА:
1. Title card (2-3 сек)
2. Hook (...)
[...numbered list with timing]

СТИЛЬ ВІДЕО (обов'язково дотримуватись):
1) Візуально — ...
2) Зображення — ...
3) Іконки — ...
4) Наратив — ...
5) Англійські терміни — ...
6) ЗАБОРОНЕНО: ...
7) Тон — ...
```

The "СТИЛЬ ВІДЕО" block is **identical across all videos in the subject** — copy it from the subject's `Стиль_візуалізації.md` (section "Стильовий якір для NotebookLM"). This guarantees consistency.

#### Visual hints structure

Slide-by-slide list, each entry like:

```markdown
- **Слайд N (Stage):** Brief description with colors mentioned (`#0D1B2A`, etc.).
```

End with a "Уникати:" line listing forbidden visual elements.

### Контрольні_питання.md

Plain markdown numbered list of 6-10 self-check questions. Format:

```markdown
# Лекція N. Контрольні питання

> Self-check after completing the module (videos + text). Не оцінюється.

1. Question one...
2. Question two...
...
```

Add a "Як перевірити свою відповідь" hint at the bottom — pointing to the relevant section of `Текстовий_контент.md`.

### Домашнє_завдання.md

Three graded tasks. Format:

```markdown
# Лекція N. Домашнє завдання

> Здати до наступної пари. Загалом 6 балів.

## Завдання 1 (обов'язкове, 2 бали)
{description}

**Вимоги:**
- ...

**Як здавати:**
- ...

## Завдання 2 (обов'язкове, 3 бали)
{description}

## Завдання 3 (бонус, +1 бал)
{description — should be more open-ended / exploratory}
```

If the lecture topic doesn't naturally produce 3 tasks, propose a mix:
- One conceptual (pseudocode / explanation)
- One code-based (write a small program)
- One exploratory (use VisuAlgo or another tool, explain something)

### Розв'язки.md

Reference solutions, for lecturer use only (not published to students). Format:

```markdown
# Лекція N. Розв'язки домашнього завдання

> Конфіденційно. Не публікувати студентам.

## Завдання 1
{step-by-step solution}

## Завдання 2
{code with comments}

```python
# example
```

**Типові помилки студентів:**
- ...

## Завдання 3
{explanation}
```

Include "Типові помилки" — what mistakes students commonly make. This helps the lecturer grade faster.

## Workflow

1. Read the subject's `Робоча_програма.docx` (if exists) — find the topic for lecture N.
2. Read the subject's `Стиль_візуалізації.md` — extract the style anchor and NotebookLM block.
3. Ask the user for any missing details (key concepts, 4 video themes).
4. Create the folder `{Subject}/Лекція N/`.
5. Generate the 9 files **in this order**:
   1. `Структура.md` (sets the plan for the rest)
   2. `Video_1.md` … `Video_4.md`
   3. `Текстовий_контент.md`
   4. `Контрольні_питання.md`
   5. `Домашнє_завдання.md`
   6. `Розв'язки.md`
6. Present the files to the user via `mcp__cowork__present_files` — at minimum `Структура.md` and one Video file.

## Pitfalls to avoid

- **Don't duplicate content across video files** — each of the 4 videos covers a distinct angle. The text block covers what's NOT in any video (typically: formal properties, lookup tables, exhaustive examples).
- **Don't make Video 4 a recap of Video 1-3** — Video 4 should look outward (motivation, what's next, real-world impact).
- **Don't put homework solutions inside `Домашнє_завдання.md`** — they go in `Розв'язки.md` (separate file).
- **Don't translate English-only library names** ("Trie", "Big-O") — use the original term, with Ukrainian explanation if needed.
- **Don't write more than ~500 words per video script body** — the goal is a 4-5 min video, not a lecture transcript.
