#!/usr/bin/env node
/**
 * generate_syllabus_docx.js
 *
 * Generate the Робоча_програма.docx file from a JSON configuration.
 *
 * Usage:
 *   node generate_syllabus_docx.js --config path/to/config.json --out path/to/output.docx
 *
 * Requires: `npm install docx` (in the working directory or globally)
 *
 * Schema of config: see references/syllabus.md
 */

const fs = require('fs');
const path = require('path');

// ─── Parse arguments ─────────────────────────────────────
function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) {
    const key = argv[i].replace(/^--/, '');
    args[key] = argv[i + 1];
  }
  return args;
}

const args = parseArgs(process.argv);
if (!args.config || !args.out) {
  console.error('Usage: node generate_syllabus_docx.js --config <config.json> --out <output.docx>');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(args.config, 'utf8'));

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageBreak, Header, Footer, PageNumber
} = require('docx');

// ─── Helpers ─────────────────────────────────────────────
const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
const borders = { top: border, bottom: border, left: border, right: border };
const PAGE_W = 9360;

function P(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    alignment: opts.align || AlignmentType.JUSTIFIED,
    children: [new TextRun({ text, bold: opts.bold, italics: opts.italic, size: opts.size || 24, color: opts.color })]
  });
}
function H1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 280, after: 200 },
    children: [new TextRun({ text })] });
}
function H2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 220, after: 140 },
    children: [new TextRun({ text })] });
}
function bullet(text, level = 0) {
  return new Paragraph({ numbering: { reference: "bullets", level }, spacing: { after: 60 },
    children: [new TextRun({ text, size: 24 })] });
}
function num(text) {
  return new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 },
    children: [new TextRun({ text, size: 22 })] });
}
function cell(text, opts = {}) {
  return new TableCell({
    borders,
    width: { size: opts.width, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    margins: { top: 100, bottom: 100, left: 140, right: 140 },
    children: Array.isArray(text) ? text : [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      children: [new TextRun({ text, bold: opts.bold, size: opts.size || 22, color: opts.color })]
    })]
  });
}
function headerCell(text, width, fillColor = "2E75B6") {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: fillColor, type: ShadingType.CLEAR },
    margins: { top: 100, bottom: 100, left: 140, right: 140 },
    children: [new Paragraph({
      children: [new TextRun({ text, bold: true, size: 22, color: "FFFFFF" })]
    })]
  });
}

// ─── Build document body ──────────────────────────────────
const children = [];

// Title page
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 2400, after: 200 },
  children: [new TextRun({ text: "Робоча програма та тематичний план", size: 32, bold: true })] }));
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 800 },
  children: [new TextRun({ text: "навчальної дисципліни", size: 26, italics: true })] }));
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
  children: [new TextRun({ text: `«${config.subject}»`, size: 44, bold: true, color: "2E75B6" })] }));
if (config.subject_en) {
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 1600 },
    children: [new TextRun({ text: config.subject_en, size: 26, italics: true, color: "808080" })] }));
}
if (config.level) {
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
    children: [new TextRun({ text: `Освітній рівень: ${config.level}`, size: 24 })] }));
}
if (config.specialty) {
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
    children: [new TextRun({ text: `Спеціальність: ${config.specialty}`, size: 24 })] }));
}
if (config.course) {
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
    children: [new TextRun({ text: `Курс: ${config.course}`, size: 24 })] }));
}
if (config.semester) {
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
    children: [new TextRun({ text: `Семестр: ${config.semester}`, size: 24 })] }));
}
children.push(new Paragraph({ children: [new PageBreak()] }));

// 1. Мета та завдання
children.push(H1("1. Мета та завдання дисципліни"));
if (config.purpose) {
  children.push(H2("1.1. Мета вивчення"));
  children.push(P(config.purpose));
}
if (config.tasks && config.tasks.length) {
  children.push(H2("1.2. Основні завдання"));
  config.tasks.forEach(t => children.push(bullet(t)));
}
if (config.outcomes && config.outcomes.length) {
  children.push(H2("1.3. Очікувані результати навчання"));
  children.push(P("Після завершення курсу студент повинен:", { bold: true }));
  config.outcomes.forEach(o => children.push(bullet(o)));
}
children.push(new Paragraph({ children: [new PageBreak()] }));

// 2. Обсяг
children.push(H1("2. Обсяг навчальної дисципліни"));
const sumW = [4680, 2340, 2340];
const sumRows = [
  new TableRow({ tableHeader: true, children: [
    headerCell("Вид навчальної роботи", sumW[0], "404040"),
    headerCell("Кількість занять", sumW[1], "404040"),
    headerCell("Годин", sumW[2], "404040"),
  ]}),
  new TableRow({ children: [
    cell("Лекційні заняття", { width: sumW[0] }),
    cell(String(config.lectures?.length || 0), { width: sumW[1], align: AlignmentType.CENTER }),
    cell(String((config.lectures?.length || 0) * 2), { width: sumW[2], align: AlignmentType.CENTER, bold: true }),
  ]}),
  new TableRow({ children: [
    cell("Практичні заняття", { width: sumW[0] }),
    cell(String(config.practicals?.length || 0), { width: sumW[1], align: AlignmentType.CENTER }),
    cell(String((config.practicals?.length || 0) * 2), { width: sumW[2], align: AlignmentType.CENTER, bold: true }),
  ]}),
  new TableRow({ children: [
    cell("Самостійна робота", { width: sumW[0] }),
    cell("—", { width: sumW[1], align: AlignmentType.CENTER }),
    cell(String(config.total_hours - ((config.lectures?.length || 0) * 2) - ((config.practicals?.length || 0) * 2)), { width: sumW[2], align: AlignmentType.CENTER, bold: true }),
  ]}),
  new TableRow({ children: [
    cell("РАЗОМ", { width: sumW[0], bold: true, fill: "F2F2F2" }),
    cell(String((config.lectures?.length || 0) + (config.practicals?.length || 0)), { width: sumW[1], align: AlignmentType.CENTER, bold: true, fill: "F2F2F2" }),
    cell(String(config.total_hours || 90), { width: sumW[2], align: AlignmentType.CENTER, bold: true, fill: "F2F2F2" }),
  ]}),
];
children.push(new Table({ width: { size: PAGE_W, type: WidthType.DXA }, columnWidths: sumW, rows: sumRows }));
children.push(P(`Загальна тривалість — ${config.ects || 3} кредити ECTS (${config.total_hours || 90} годин).`, { italic: true }));
children.push(new Paragraph({ children: [new PageBreak()] }));

// 3. Модулі
if (config.modules && config.modules.length) {
  children.push(H1("3. Модульна структура курсу"));
  const modW = [720, 4000, 2000, 2640];
  const modRows = [
    new TableRow({ tableHeader: true, children: [
      headerCell("№", modW[0], "7030A0"),
      headerCell("Назва модуля", modW[1], "7030A0"),
      headerCell("Лекції", modW[2], "7030A0"),
      headerCell("Практичні", modW[3], "7030A0"),
    ]})
  ];
  config.modules.forEach((m, idx) => {
    const fill = idx % 2 === 0 ? "F5EFF8" : "FFFFFF";
    modRows.push(new TableRow({ children: [
      cell(String(m.n), { width: modW[0], fill, align: AlignmentType.CENTER, bold: true }),
      cell(m.name, { width: modW[1], fill, bold: true }),
      cell(m.lectures || "—", { width: modW[2], fill, align: AlignmentType.CENTER }),
      cell(m.practicals || "—", { width: modW[3], fill, align: AlignmentType.CENTER }),
    ]}));
  });
  children.push(new Table({ width: { size: PAGE_W, type: WidthType.DXA }, columnWidths: modW, rows: modRows }));
  children.push(new Paragraph({ children: [new PageBreak()] }));
}

// 4. Тематичний план лекцій
if (config.lectures && config.lectures.length) {
  children.push(H1("4. Тематичний план лекційних занять"));
  const lecW = [720, 720, 4400, 3520];
  const lecRows = [
    new TableRow({ tableHeader: true, children: [
      headerCell("№", lecW[0], "2E75B6"),
      headerCell("Год.", lecW[1], "2E75B6"),
      headerCell("Тема лекції", lecW[2], "2E75B6"),
      headerCell("Ключові поняття", lecW[3], "2E75B6"),
    ]})
  ];
  config.lectures.forEach((l, idx) => {
    const fill = idx % 2 === 0 ? "F2F7FC" : "FFFFFF";
    lecRows.push(new TableRow({ children: [
      cell(String(l.n), { width: lecW[0], fill, align: AlignmentType.CENTER, bold: true }),
      cell(String(l.hours || 2), { width: lecW[1], fill, align: AlignmentType.CENTER }),
      cell(l.topic, { width: lecW[2], fill, bold: true }),
      cell(l.key_concepts || "", { width: lecW[3], fill, size: 20 }),
    ]}));
  });
  children.push(new Table({ width: { size: PAGE_W, type: WidthType.DXA }, columnWidths: lecW, rows: lecRows }));
  children.push(new Paragraph({ children: [new PageBreak()] }));

  // 5. Детальний опис лекцій
  children.push(H1("5. Детальний опис лекцій"));
  config.lectures.forEach(l => {
    children.push(H2(`Лекція ${l.n}. ${l.topic}`));
    children.push(new Paragraph({ spacing: { after: 80 }, children: [
      new TextRun({ text: "Обсяг: ", bold: true, size: 22 }),
      new TextRun({ text: `${l.hours || 2} год.`, size: 22 }),
    ]}));
    if (l.goal) {
      children.push(new Paragraph({ spacing: { after: 80 }, children: [
        new TextRun({ text: "Мета: ", bold: true, size: 22 }),
        new TextRun({ text: l.goal, size: 22 }),
      ]}));
    }
    if (l.key_concepts) {
      children.push(new Paragraph({ spacing: { after: 160 }, children: [
        new TextRun({ text: "Ключові поняття: ", bold: true, size: 22 }),
        new TextRun({ text: l.key_concepts, size: 22 }),
      ]}));
    }
  });
  children.push(new Paragraph({ children: [new PageBreak()] }));
}

// 6. Практичні
if (config.practicals && config.practicals.length) {
  children.push(H1("6. Тематичний план практичних занять"));
  const prW = [600, 700, 1100, 3000, 3960];
  const prRows = [
    new TableRow({ tableHeader: true, children: [
      headerCell("№", prW[0], "548235"),
      headerCell("Год.", prW[1], "548235"),
      headerCell("Після", prW[2], "548235"),
      headerCell("Тема", prW[3], "548235"),
      headerCell("Завдання", prW[4], "548235"),
    ]})
  ];
  config.practicals.forEach((p, idx) => {
    const fill = idx % 2 === 0 ? "F3F8EE" : "FFFFFF";
    const tasks = p.tasks || [];
    const taskCell = new TableCell({
      borders,
      width: { size: prW[4], type: WidthType.DXA },
      shading: { fill, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 140, right: 140 },
      children: tasks.length ? tasks.map(t => new Paragraph({
        spacing: { after: 40 },
        children: [new TextRun({ text: "• " + t, size: 20 })]
      })) : [new Paragraph({ children: [new TextRun({ text: "—", size: 20 })] })]
    });
    prRows.push(new TableRow({ children: [
      cell(String(p.n), { width: prW[0], fill, align: AlignmentType.CENTER, bold: true }),
      cell(String(p.hours || 2), { width: prW[1], fill, align: AlignmentType.CENTER }),
      cell(p.after_lecture || "—", { width: prW[2], fill, align: AlignmentType.CENTER, size: 20 }),
      cell(p.topic || "", { width: prW[3], fill, bold: true, size: 22 }),
      taskCell,
    ]}));
  });
  children.push(new Table({ width: { size: PAGE_W, type: WidthType.DXA }, columnWidths: prW, rows: prRows }));
  children.push(new Paragraph({ children: [new PageBreak()] }));
}

// 7. Оцінювання
if (config.assessment && config.assessment.length) {
  children.push(H1("7. Система оцінювання"));
  const asW = [5500, 3860];
  const asRows = [
    new TableRow({ tableHeader: true, children: [
      headerCell("Вид контролю", asW[0], "C00000"),
      headerCell("Бали", asW[1], "C00000"),
    ]})
  ];
  let total = 0;
  config.assessment.forEach((a, idx) => {
    const fill = idx % 2 === 0 ? "FCEDED" : "FFFFFF";
    asRows.push(new TableRow({ children: [
      cell(a.name, { width: asW[0], fill }),
      cell(String(a.points), { width: asW[1], fill, align: AlignmentType.CENTER, bold: true }),
    ]}));
    total += a.points;
  });
  asRows.push(new TableRow({ children: [
    cell("РАЗОМ", { width: asW[0], bold: true, fill: "F2F2F2" }),
    cell(String(total), { width: asW[1], bold: true, fill: "F2F2F2", align: AlignmentType.CENTER }),
  ]}));
  children.push(new Table({ width: { size: PAGE_W, type: WidthType.DXA }, columnWidths: asW, rows: asRows }));
  children.push(new Paragraph({ children: [new PageBreak()] }));
}

// 8. Література
if (config.literature_base || config.literature_aux || config.literature_online) {
  children.push(H1("8. Рекомендована література"));
  if (config.literature_base && config.literature_base.length) {
    children.push(H2("8.1. Базова література"));
    config.literature_base.forEach(b => children.push(num(b)));
  }
  if (config.literature_aux && config.literature_aux.length) {
    children.push(H2("8.2. Допоміжна література"));
    config.literature_aux.forEach(b => children.push(num(b)));
  }
  if (config.literature_online && config.literature_online.length) {
    children.push(H2("8.3. Інтернет-ресурси"));
    config.literature_online.forEach(b => children.push(bullet(b)));
  }
  children.push(new Paragraph({ children: [new PageBreak()] }));
}

// 9. Політики
if (config.policies) {
  children.push(H1("9. Політики курсу"));
  if (config.policies.language) {
    children.push(H2("9.1. Мова викладання"));
    children.push(P(config.policies.language));
  }
  if (config.policies.programming_language) {
    children.push(H2("9.2. Мова програмування / інструменти"));
    children.push(P(config.policies.programming_language));
  }
  if (config.policies.academic_integrity) {
    children.push(H2("9.3. Академічна доброчесність"));
    children.push(P(config.policies.academic_integrity));
  }
  if (config.policies.tips && config.policies.tips.length) {
    children.push(H2("9.4. Поради щодо ефективного навчання"));
    config.policies.tips.forEach(t => children.push(bullet(t)));
  }
  children.push(new Paragraph({ children: [new PageBreak()] }));
}

// 10. Календар
if (config.schedule && config.schedule.length) {
  children.push(H1("10. Орієнтовний календарно-тематичний план"));
  const calW = [1300, 4500, 3560];
  const calRows = [
    new TableRow({ tableHeader: true, children: [
      headerCell("Тиждень", calW[0], "2E75B6"),
      headerCell("Лекція", calW[1], "2E75B6"),
      headerCell("Практичне", calW[2], "2E75B6"),
    ]})
  ];
  config.schedule.forEach((s, idx) => {
    const fill = idx % 2 === 0 ? "F2F7FC" : "FFFFFF";
    calRows.push(new TableRow({ children: [
      cell(String(s.week), { width: calW[0], fill, align: AlignmentType.CENTER, bold: true }),
      cell(s.lecture || "—", { width: calW[1], fill }),
      cell(s.practical || "—", { width: calW[2], fill }),
    ]}));
  });
  children.push(new Table({ width: { size: PAGE_W, type: WidthType.DXA }, columnWidths: calW, rows: calRows }));
}

// ─── Build document ──────────────────────────────────────
const doc = new Document({
  creator: "course-creator skill",
  title: `Робоча програма — ${config.subject}`,
  styles: {
    default: { document: { run: { font: "Arial", size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "2E75B6" },
        paragraph: { spacing: { before: 320, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "1F4E79" },
        paragraph: { spacing: { before: 240, after: 140 }, outlineLevel: 1 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `${config.subject} — Робоча програма`, size: 18, italics: true, color: "808080" })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "Стор. ", size: 18, color: "808080" }),
        new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080" }),
        new TextRun({ text: " з ", size: 18, color: "808080" }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: "808080" }),
      ] })] }) },
    children
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.mkdirSync(path.dirname(args.out), { recursive: true });
  fs.writeFileSync(args.out, buffer);
  console.log(`OK: ${args.out}`);
}).catch(err => {
  console.error('ERROR:', err);
  process.exit(1);
});
