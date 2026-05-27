# Reference: Робоча програма (Syllabus)

This reference governs the `create-syllabus` and `import-syllabus` commands. The output is **always a `.docx` file** named `Робоча_програма.docx`, placed at the subject's folder root.

## Information to gather first

Ask the user (use AskUserQuestion where appropriate) for:

1. **Назва дисципліни** (Ukrainian + English)
2. **К-ть лекцій** + **к-ть практичних занять**
3. **Кредити ECTS / години** (default: 3 ECTS = 90 hours)
4. **Освітній рівень** (бакалавр / магістр)
5. **Спеціальність** (e.g., 121 ІПЗ / 122 КН)
6. **Курс**, **семестр**
7. **Аудиторія**: школа / 1-2 курс / 3-4 курс / магістратура / олімпіада
8. **Мова викладання**
9. **Тематичний план**:
   - If creating from scratch — ask user for a high-level topic list, then propose a detailed plan and confirm before generating.
   - If importing — request the existing program (text / md / pdf path / pasted content) and parse it.
10. **Модулі**: how lectures group (default: 3-4 logical modules)
11. **Базова література**: 3-5 textbooks
12. **Інтернет-ресурси**: 3-5 (e.g., LeetCode, VisuAlgo for CS; specific platforms for other disciplines)

## Required document structure

The .docx must contain these sections, in order:

1. **Title page** — subject name (Ukrainian + English), specialty, course, year
2. **Section 1. Мета та завдання** — purpose, key tasks, learning outcomes
3. **Section 2. Обсяг дисципліни** — table of lectures + practicals + self-study hours
4. **Section 3. Модульна структура** — 3-5 modules, which lectures belong to each
5. **Section 4. Тематичний план лекцій** — table: №, годин, тема, ключові поняття
6. **Section 5. Детальний опис лекцій** — for each lecture: hours, мета, ключові поняття
7. **Section 6. Тематичний план практичних** — table: №, після якої лекції, тема, завдання
8. **Section 7. Система оцінювання** — 100-point scale + ECTS conversion
9. **Section 8. Рекомендована література** — base + auxiliary + online
10. **Section 9. Політики курсу** — language, programming language (if CS), academic integrity
11. **Section 10. Календарно-тематичний план** — week-by-week schedule

## Generating the .docx

Use the script at `scripts/generate_syllabus_docx.js`. It accepts a JSON config and produces the .docx.

### Invocation

```bash
# Write the JSON config to /tmp/syllabus_config.json, then:
cd /tmp && node /path/to/skill/scripts/generate_syllabus_docx.js \
    --config /tmp/syllabus_config.json \
    --out "/path/to/Subject/Робоча_програма.docx"
```

The script depends on `docx-js` (`npm install docx` in the working directory before invocation, or install globally once).

### Config schema

```json
{
  "subject": "Алгоритми та структури даних",
  "subject_en": "Algorithms and Data Structures",
  "specialty": "121 Інженерія програмного забезпечення",
  "level": "бакалавр",
  "course": "1-2",
  "semester": "1 семестр 2025/2026",
  "ects": 3,
  "total_hours": 90,
  "audience": "Студенти 1-2 курсу",
  "lectures": [
    {
      "n": 1,
      "hours": 2,
      "topic": "Вступ до курсу. Поняття алгоритму та структури даних",
      "key_concepts": "Алгоритм (algorithm), структура даних (data structure), формула Вірта",
      "goal": "Сформувати уявлення про предмет"
    }
    // ... one entry per lecture
  ],
  "practicals": [
    {
      "n": 1,
      "hours": 2,
      "after_lecture": "Л.3-5",
      "topic": "Лінійні структури: масиви, списки, стеки, черги",
      "tasks": [
        "Реалізувати динамічний масив",
        "Реалізувати двозв'язний список"
      ]
    }
  ],
  "modules": [
    { "n": 1, "name": "Основи аналізу алгоритмів", "lectures": "Л.1 – Л.5", "practicals": "ПР.1" }
  ],
  "assessment": [
    { "name": "Активність на лекціях", "points": 10 },
    { "name": "5 практичних робіт", "points": 30 },
    { "name": "Модульний контроль №1", "points": 15 },
    { "name": "Модульний контроль №2", "points": 15 },
    { "name": "Підсумковий екзамен", "points": 30 }
  ],
  "literature_base": [
    "Cormen T. H. et al. Introduction to Algorithms. — 4th ed. — MIT Press, 2022."
  ],
  "literature_aux": ["..."],
  "literature_online": ["VisuAlgo — https://visualgo.net/"],
  "policies": {
    "programming_language": "Python 3.10+",
    "academic_integrity": "Списування заборонено. AI-інструменти — як довідка."
  },
  "schedule": [
    { "week": 1, "lecture": "Л.1 Вступ", "practical": "—" }
  ]
}
```

## Import flow (import-syllabus)

When the user provides an existing syllabus:

1. **Read** the source (text, .md, .docx — extract with pandoc; .pdf — extract with pdftotext).
2. **Parse** the structure: lectures, practicals, modules, assessment.
3. **Confirm** with the user that the parsing is correct (show a table summary).
4. **Fill in gaps** by asking — most imported programs miss some sections (e.g., key_concepts, English terms, online resources).
5. **Generate** the .docx via the same script.

If the source structure differs significantly from the required one (e.g., it's missing assessment criteria), ask the user to provide the missing pieces rather than fabricating.

## Quality checks

After generation:

- Validate the .docx using `python /path/to/skill-creator/.../docx/scripts/office/validate.py` (or whichever validator is available).
- Confirm the file opens cleanly (size > 15 KB usually indicates correct generation).
- Present the file to the user via `mcp__cowork__present_files`.

## When NOT to use this command

- If the user wants a 1-page summary instead of a full syllabus → use a regular text response.
- If the user wants a lecture-specific plan → use `create-lecture N` instead.
- If the user just wants to outline modules → ask whether they want a full syllabus or just a brainstorming session.
