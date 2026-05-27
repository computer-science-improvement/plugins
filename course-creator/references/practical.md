# Reference: Practical session block (`Практичне N/`)

This reference governs the `create-practical N` command. The output is a folder `Практичне N/` inside the subject's directory, with **3 files**.

## Purpose of a Practical block

Practical sessions are different from lectures: they are **hands-on**, with students writing code (or solving problems) during 2 academic hours. Typically:
- 1 practical per 2-3 lectures
- 3-5 connected tasks of increasing difficulty
- Students submit code/solutions before next practical for grading

No videos — pure task lists. Students should arrive having already studied relevant lectures.

## Required files in Практичне N/

| File             | Length      | Purpose                                                |
| ---------------- | ----------- | ------------------------------------------------------ |
| `Структура.md`   | ~80 lines   | Practical metadata, plan for the 90 minutes            |
| `Завдання.md`    | ~150 lines  | The actual task list (for students)                    |
| `Розв'язки.md`   | ~200 lines  | Reference solutions with code (lecturer-only)          |

## Information to gather

For each practical, ask the user:

1. **Тема практичного** — usually tied to a group of recent lectures
2. **Після яких лекцій проводиться** — e.g., "після Лекцій 3-5"
3. **Цілі заняття** — what skill the student should leave with
4. **К-ть та складність завдань** — typically 3-5 tasks, mix of difficulty
5. **Тривалість** — default 2 academic hours (90 min)
6. **Інструмент** — Python / C++ / paper / board / specific platform
7. **Як оцінюється** — 6 points total, distribution between tasks

## Structure of each file

### Структура.md

```markdown
# Практичне N. Структура

**Тема:** {topic}
**Дисципліна:** {subject}
**Місце в програмі:** Після Лекцій {N-M}
**Тривалість:** 2 академічні години (90 хв)
**Оцінювання:** до 6 балів

---

## Цілі заняття

Після завершення студент:
1. ...
2. ...
3. ...

---

## План заняття

| Час       | Активність                       | Деталі                                |
| --------- | -------------------------------- | ------------------------------------- |
| 0-5 хв    | Підготовка                       | Перевірка робочого середовища         |
| 5-15 хв   | Розбір теми                      | Викладач коротко повторює ключові поняття |
| 15-75 хв  | Виконання завдань                | Самостійна або парна робота           |
| 75-85 хв  | Демонстрація розв'язків          | 1-2 студенти показують свої розв'язки  |
| 85-90 хв  | Підсумок та анонс ДЗ             | Що буде на наступному занятті         |

---

## Передумови

Студент має:
- Опрацювати лекції {N-M}
- Мати встановлене середовище ({tool})
- Прочитати теоретичний блок практичного (якщо є)

---

## Список файлів

```
Практичне N/
├── Структура.md       ← цей файл
├── Завдання.md        ← завдання для студентів
└── Розв'язки.md       ← розв'язки (тільки викладач)
```

---

## Робочий процес викладача

1. Перед заняттям — переглянути Розв'язки.md, підготувати дошку/проектор.
2. На занятті — роздати студентам посилання на Завдання.md.
3. Допомагати, не давати готових відповідей.
4. У кінці — швидкий розбір 1-2 показових розв'язків.
5. Зібрати роботи на оцінювання.
```

### Завдання.md

Pure task list. Format:

```markdown
# Практичне N. {Topic}

**Тема:** {topic}
**Дисципліна:** {subject}
**Місце в програмі:** Після Лекцій {N-M}
**Тривалість:** 90 хвилин

---

## Передумови

Перш ніж виконувати завдання, переконайся, що ти:
- Опрацював лекції {N-M}
- Маєш встановлене середовище: {tool, version}
- Розумієш ключові поняття: {3-5 терміни}

Якщо щось не так — звернись до викладача в перші 5 хв заняття.

---

## Завдання 1 ({points} бали) — {difficulty: легке/середнє/складне}

**Постановка:**

{Description of the task in clear, unambiguous language}

**Вхід:** {format}

**Вихід:** {format}

**Приклад:**

```
Вхід:
{example input}

Вихід:
{example output}
```

**Підказки:**
- {Hint 1 — if appropriate; for harder tasks omit}
- {Hint 2}

**Як здавати:**
- Файл `task_1_{slug}.{ext}` у репозиторії {repo}
- Або відправити викладачу до кінця заняття

---

## Завдання 2 ({points} бали) — {difficulty}

{Same structure}

---

## Завдання 3 ({points} бали) — {difficulty}

{Same structure}

---

## Завдання 4 (бонус, +1 бал) — складне

{An open-ended or harder task for those who finish early}

---

## Чек-лист перед здачею

- [ ] Код запускається без помилок
- [ ] Перевірено на наданих прикладах
- [ ] Перевірено на крайніх випадках (порожній вхід, великі числа, …)
- [ ] Код прокоментовано українською або англійською
- [ ] Файл має правильну назву

---

## Якщо застряг

- Підійди до викладача — питай поточно, не зберігай питання «на потім»
- Подивись на VisuAlgo / {subject-specific tool}
- Попробуй пояснити свою проблему сусіду — часто допомагає
```

### Розв'язки.md

Reference solutions, with explanations and common mistakes. Format:

```markdown
# Практичне N. Розв'язки

> **Конфіденційно.** Не публікувати студентам.
> Цей файл — для викладача.

---

## Завдання 1

**Підхід:** {1-2 sentences on the approach}

**Часова складність:** O(...)
**Просторова складність:** O(...)

**Код:**

```python
def solution_1(input):
    # implementation with comments
    pass
```

**Покрокове пояснення:**
1. ...
2. ...

**Типові помилки студентів:**
- Не врахували порожній вхід → IndexError
- Перепутали умову циклу → off-by-one
- {ще 2-3 типові помилки}

**Як перевіряти:**
- Тест 1: ... → очікувано ...
- Тест 2: крайній випадок ... → очікувано ...

---

## Завдання 2

{Same structure}

---

## Завдання 3

{Same structure}

---

## Завдання 4 (бонус)

{Solution + extension}

---

## Орієнтовний розподіл балів

| Завдання | Бали | Що оцінюється                                  |
| -------- | ---- | ---------------------------------------------- |
| 1        | X    | Коректність + читабельність                    |
| 2        | X    | Коректність + ефективність                     |
| 3        | X    | Коректність + наявність крайніх випадків       |
| Бонус    | +1   | Будь-який робочий розв'язок                    |

---

## Підготовка до наступного практичного

Зв'язати з темою наступної практичної: {short description}
```

## Workflow

1. Read the subject's `Робоча_програма.docx` to find this practical's official theme and the lectures it follows.
2. Ask the user for task ideas — if they have specific tasks in mind, use them; if not, propose 3-4 tasks based on the topic and confirm.
3. Create `{Subject}/Практичне N/` folder.
4. Generate files in this order:
   1. `Структура.md`
   2. `Завдання.md`
   3. `Розв'язки.md` (last — easier to write after the tasks are finalized)
5. Present `Завдання.md` to the user via `mcp__cowork__present_files` (the task file is the most-used).

## Pitfalls to avoid

- **Don't make all tasks the same difficulty** — students should ramp up.
- **Don't bundle tasks too tightly** — if Task 3 depends on Task 1's correctness, slow students get stuck. Either explicit dependency must be acceptable, or tasks should be independent.
- **Don't include solutions in `Завдання.md`** — they live in `Розв'язки.md`.
- **Don't write tasks without expected output** — students need to know what success looks like.
- **Don't forget the bonus task** — students who finish early need something to do.
