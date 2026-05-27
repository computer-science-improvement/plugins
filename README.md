# Claude Cowork Plugins / Skills

Monorepo of personal plugins and skills for **Claude Cowork**.

Each folder at the root is a standalone plugin or skill, ready to install. Compiled `.skill` artifacts live in `<plugin>/dist/` with the version in the filename.

---

## Available plugins / skills

| Plugin                                       | Version | Purpose                                                                  |
| -------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| [`course-creator/`](./course-creator/)       | 1.0.0   | Generate university course materials (syllabus + lectures + practicals)  |

> This list is updated when new plugins are added.

---

## How to install any plugin

1. Open the folder of the plugin you need.
2. Go into `dist/` — built `.skill` files live there, named with their version.
3. Download the version you want.
4. Drag it into the Claude Cowork window → click **Save skill**.

Each plugin has its own `README.md` with detailed documentation.

---

## Repository layout

```
plugins/
├── README.md                    ← this file (monorepo overview)
├── .gitignore                   ← single gitignore for all plugins
└── <plugin-name>/               ← one plugin = one folder
    ├── README.md                ← plugin-specific docs
    ├── SKILL.md                 ← skill entry point
    ├── references/              ← detailed guides
    ├── scripts/                 ← helper scripts
    ├── assets/                  ← templates and static files
    └── dist/                    ← compiled .skill artifacts
        └── <plugin>-vX.Y.Z.skill
```

---

## How to add a new plugin

1. Create a folder at the repo root with a kebab-case name: `mkdir my-new-plugin`.
2. Fill it with the standard layout (`SKILL.md`, `references/`, `scripts/`, etc.).
3. Add a `README.md` for the plugin.
4. Package it as a `.skill` file using `package_skill.py` from the `skill-creator` skill, and drop the output into `dist/`.
5. Add a row for your plugin to the "Available plugins" table in this README.
6. Commit:
   ```bash
   git add my-new-plugin/ README.md
   git commit -m "Add my-new-plugin v0.1.0"
   ```

---

## Versioning

Each plugin is versioned independently using **Semantic Versioning**:

- **MAJOR** (`1.0.0` → `2.0.0`) — breaking changes to structure or API
- **MINOR** (`1.0.0` → `1.1.0`) — new backwards-compatible functionality
- **PATCH** (`1.0.0` → `1.0.1`) — bug fixes without functional changes

When releasing a new plugin version:
1. Repackage the `.skill` file with the new version in its name.
2. Keep older versions alongside (preserve history).
3. Commit with a message like `<plugin>: vX.Y.Z — short description`.

---

## GitHub workflow (optional)

If the repository ends up on GitHub:

- **Releases** — for each plugin release, create a GitHub Release tagged `<plugin>/vX.Y.Z` (e.g., `course-creator/v1.0.0`). Attach the `.skill` file as a release asset.
- **Issues** — collect feedback from teammates.
- **Branches** — develop new plugins on `feature/<plugin-name>` branches.

---

## Requirements

- Claude Desktop App with **Cowork** mode enabled — required to install `.skill` files.
- Per-plugin requirements (Node.js, Python, accounts, etc.) are listed in each plugin's README.

---

## License & contact

Internal tooling. For questions or proposals, contact **Valentyn Tupota** (gm.tupota.valik@gmail.com).
