# Reference: Вступ block (`Вступ/`)

This reference governs the `create-intro` command. The output is a folder `Вступ/` inside the subject's directory, with **4 files**.

## Purpose of the Вступ block

This is the **first thing students see** when they open the course. It happens BEFORE any lecture. Goals:

- Welcome students and set context
- Explain the course format (flipped classroom)
- List tools to install (e.g., Python, VS Code, LeetCode)
- Cover grading and academic integrity
- Provide a course schedule overview

After this block, students proceed to Лекція 1.

## Required files in Вступ/

| File                          | Length      | Purpose                                                |
| ----------------------------- | ----------- | ------------------------------------------------------ |
| `Структура.md`                | ~100 lines  | Navigator with timecodes and NotebookLM instructions   |
| `Текстовий_контент.md`        | ~250 lines  | Welcome message + tools setup + rules + FAQ           |
| `Video_1_Welcome.md`          | ~150 lines  | Welcome video script (3-4 min)                         |
| `Video_2_How_Course_Works.md` | ~150 lines  | Format explanation video script (3-4 min)              |

## Information to gather

Most of the intro content is **subject-agnostic** and can be inferred from the syllabus. But ask the user for:

1. **Лектор** — name (for "About lecturer" sentence in Welcome video, if desired)
2. **Tools to install** — varies by subject:
   - CS courses: Python + VS Code + LeetCode + VisuAlgo
   - Math courses: maybe Wolfram Alpha + Geogebra + paper notebook
   - Data analysis: Python + Jupyter + Kaggle
   Confirm with user.
3. **Special policies** — anything subject-specific (e.g., "submit assignments in LaTeX")
4. **First week schedule** — what students do BEFORE the first lecture (typically: watch intro, install tools)

## Structure of each file

### Структура.md

Navigator for the block. Required sections:

1. Title block (block name, subject, audience, total time)
2. Призначення блоку (one paragraph: what students get from this block)
3. Цілі блоку (5-6 learning outcomes)
4. Тайм-код блоку (table: format / duration / topic, both videos and text)
5. План відеолекцій (2 video blocks: file, duration, goal, key points, tone)
6. План текстового блоку (table of sections in text content)
7. План аудиторної частини (15 min breakdown: introductions, platform demo, Q&A, course intro)
8. Список файлів блоку (file tree)
9. Робочий процес (numbered steps from "student arrives" to "starts Module 1")

### Текстовий_контент.md

Three sections: A (tools), B (rules), C (FAQ). Required structure:

```markdown
# Вступ. Текстовий блок

**Ласкаво просимо до курсу «{Subject}».**

> Reading time: ~10 хвилин
> Виконуй після перегляду двох вступних відео.

## Як проходити цей блок
{5-step process}

## Зміст
{table of contents}

---

## Розділ A. Інструменти та налаштування

{For each tool: subsection with installation steps, links, sanity check}

### A.1. {Tool 1 name}
{description, purpose}

**Встановлення:**
1. ...
2. ...

### A.N. Швидка перевірка готовності
{Final sanity check — usually a Hello World or sample task}

---

## Розділ B. Оцінювання та правила

### B.1. Шкала оцінювання — 100 балів
{Table: вид контролю / бали — should match syllabus}

### B.2. Дедлайни
{Late policy}

### B.3. Академічна доброчесність
{Plagiarism, AI tools, Stack Overflow policy}

### B.4. Як отримати допомогу
{Q&A on пара, materials available, etc.}

---

## Розділ C. FAQ

### Скільки часу займатиме курс на тиждень?
{Answer}

### Що, якщо я ніколи не програмував? (if CS)
{Answer}

### Як готуватись до модульного контролю?
{Answer}

### Що, якщо я пропустив пару?
{Answer}

### Чи буде сертифікат?
{Answer}

{Add 2-3 more subject-specific FAQs}

---

## Дорожня карта курсу

{Week-by-week schedule table}

---

## Що далі

Якщо ти виконав налаштування — переходь до **Модуля 1: {topic}**.

> *{Famous quote relevant to the subject}*
> — {Author}
```

### Video_1_Welcome.md

Welcome video script. Required sections (same shape as lecture videos):

1. Title `# Вступ · Відео 1. Ласкаво просимо до курсу`
2. One-line description (blockquote)
3. Метадані table
4. Стиль (короткий якір) blockquote
5. Мета відео
6. Що має знати глядач після перегляду
7. Сценарій з timecodes:
   - 0:00–0:05 Title card
   - 0:05–0:35 Introduction
   - 0:35–1:15 Why fundamental
   - 1:15–2:00 What you'll get
   - 2:00–2:45 Practical value (interviews / careers / quality)
   - 2:45–3:20 Course format
   - 3:20–3:30 End card
8. Опорні факти
9. Промпт для NotebookLM (with full стилістичний block)
10. Опціональні візуальні підказки (8 slides)

### Video_2_How_Course_Works.md

Format explanation. Sections:

1. Same metadata structure
2. Сценарій:
   - 0:00–0:05 Title card
   - 0:05–0:30 What is flipped classroom
   - 0:30–1:15 Structure of one module
   - 1:15–1:50 Weekly rhythm
   - 1:50–2:30 Course structure overall
   - 2:30–3:10 Tools to set up
   - 3:10–3:20 End card

The prompt should reference Linear / Notion / Stripe as onboarding aesthetic references.

## Workflow

1. Read the subject's `Стиль_візуалізації.md` to extract the style block.
2. Read the syllabus (if exists) to extract assessment rules and schedule.
3. Ask the user for missing items (tools list, lecturer name).
4. Create `{Subject}/Вступ/` folder.
5. Generate files in this order:
   1. `Структура.md`
   2. `Video_1_Welcome.md`
   3. `Video_2_How_Course_Works.md`
   4. `Текстовий_контент.md` (last, because it integrates the schedule)
6. Present `Структура.md` and `Текстовий_контент.md` to the user.

## When NOT to create intro

- If the user already has onboarding materials on the platform that don't need duplication.
- If the course is internal/private and students already know the lecturer/format.

In such cases, suggest skipping `create-intro` and going straight to `create-lecture 1`.
