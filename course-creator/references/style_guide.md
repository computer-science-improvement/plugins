# Reference: Style guide (`Стиль_візуалізації.md`)

This reference governs the style guide file at the subject root, and the `update-style` command.

## Purpose

`Стиль_візуалізації.md` is a **single source of truth** for the visual and narrative style of all video content in the subject. It is referenced from every video script's "Стиль (короткий якір)" section, and its "Стильовий якір для NotebookLM" block is copy-pasted into every video's NotebookLM prompt.

Without this file, video quality would drift across the course — one video looks like Khan Academy doodles, another like Apple keynote. The style file enforces consistency.

## When to use the default

For most subjects, the default professional template at `assets/Стиль_візуалізації.template.md` works as-is. Copy it during `create-course-skeleton`. No further action needed unless the lecturer requests changes.

## When to customize

`update-style` is invoked when the lecturer wants to deviate from the default. Common reasons:
- Non-STEM discipline (history, languages) — examples and metaphors should change
- Different color preference (subject branding)
- Lecturer wants softer / warmer tone (less "tech corporate")

## What CAN be safely changed

| Section            | Customizable?                                                  |
| ------------------ | -------------------------------------------------------------- |
| Color palette      | Yes — but stay with 4-6 colors max, no neons                   |
| Typography         | Yes — but keep sans-serif for UI, mono for code                |
| Example references | Yes — swap out CS-specific apps for subject-relevant examples  |
| Narrative tone     | Yes — but stay professional, no shift to motivational          |
| Anti-patterns      | Yes — add subject-specific ones                                |

## What should NOT be changed

| Section                           | Why fixed                                              |
| --------------------------------- | ------------------------------------------------------ |
| The 8-section structure of file   | Templates depend on this                               |
| Anti-patterns list (do not delete)| Always relevant for video production                   |
| Quality checklist (8 items)       | Standard production checklist                          |
| Stylistic anchor block format     | Used verbatim in every video's NotebookLM prompt       |

## File structure (must be preserved)

```
1. Фундаментальні принципи
2. Візуальна ідентичність
   2.1 Кольорова палітра
   2.2 Типографіка
   2.3 Сітка та простір
   2.4 Іконографіка
   2.5 Зображення
   2.6 Діаграми та графіка
   2.7 Код
3. Стиль наративу
   3.1 Тон
   3.2 Темп
   3.3 Лексика
   3.4 Звертання
   3.5 Структура висловлення
   3.6 Гачки
4. Структура одного відео (стандартний шаблон)
5. Анти-патерни
6. Орієнтири якості (референси)
7. Стильовий якір для NotebookLM
8. Чек-лист перед публікацією відео
```

## Update workflow

When user runs `update-style`:

1. Read the current `Стиль_візуалізації.md`.
2. Ask the user what specifically they want to change (use AskUserQuestion for common categories).
3. Show the diff (which sections will change).
4. Confirm with user before saving.
5. Save and re-present.

Never silently rewrite the whole file — always preserve sections the user didn't ask to change.

## How videos consume the style guide

Every video file has two style references:

1. **Short anchor** in metadata (1 blockquote, ~3 lines) — descriptive summary.
2. **Full block** inside the NotebookLM prompt (~30 lines) — copy-paste from the "Стильовий якір для NotebookLM" section of the style file.

When the style file is updated, **every video file should ideally be re-synced** — at minimum its prompt block. The skill should offer to do this automatically:
> "Стиль оновлено. Бажаєте оновити промпти у всіх існуючих відео цього курсу? (Це автоматично замінить блок 'СТИЛЬ ВІДЕО' у кожному `Video_*.md`.)"

If the user agrees, walk through every `Video_*.md` in the subject's tree and replace the СТИЛЬ ВІДЕО section between known markers.

## Asset location

The template lives at `assets/Стиль_візуалізації.template.md` inside the skill. To use it:

```bash
cp /path/to/skill/assets/Стиль_візуалізації.template.md \
   "/path/to/Subject/Стиль_візуалізації.md"
```

The template uses `{{SUBJECT}}` and `{{SUBJECT_EN}}` placeholders — replace them with the actual values during copy.
