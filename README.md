<div align="center">
  <img src="icon-192.png" width="76" height="76" alt="mind-os icon" />
  <h1>mind-os</h1>
  <p>Minimalist local-first Markdown knowledge graph &amp; project app inspired by Obsidian.</p>
  <p>
    <a href="#english">English</a> ·
    <a href="#русский">Русский</a> ·
    <a href="https://github.com/Alizhan-T/mind-os/releases"><strong>Download Desktop App</strong></a> ·
    <a href="https://alizhan-t.github.io/mind-os/"><strong>Open Web App</strong></a>
  </p>
</div>

<p align="center">
  <img src="docs/screenshots/split-dark.png" alt="mind-os Split Mode — 3D Orbital Graph and Reading View in Obsidian Dark theme" width="100%" />
</p>

---

<a id="english"></a>
## English

A minimalist, local-first Markdown knowledge base and project app inspired by Obsidian — combining a real folder of `.md` files, a clean Markdown editor, and a 3D/2D glowing monochrome orbital graph.

### Features

- **Real `.md` Vault on Disk (Obsidian-compatible):** Open any folder on your Mac or PC — including an existing Obsidian vault. Every note is a plain `.md` file with standard YAML frontmatter (`status`, `next`), extra frontmatter properties are preserved, and deleting a note safely moves it to Trash.
- **3 Workspace Modes (`⌘1` / `⌘2` / `⌘3`):**
  - **Graph** — full-bleed 3D/2D orbital constellation with cached 60–120 FPS glow sprites, depth perspective, and Focus flight (`F`).
  - **Split** — live 3D/2D constellation on the left + full Markdown editor on the right (watch stars and `[[link]]` beams appear as you type).
  - **Editor** — distraction-free writing canvas with a collapsible file explorer, live search, status filters, and inbox.
- **Obsidian-style Markdown Editor & Reading View (`⌘E`):**
  - Formatting toolbar, `Tab` indent, `⌘B`/`⌘I`, `#tags`, code blocks, blockquotes.
  - **Interactive checklists (`- [ ]` / `- [x]`):** toggle tasks directly in Reading View and save straight to disk.
  - **Automatic `[[wikilink]]` updates:** renaming a note renames the `.md` file on disk and updates all `[[Old Name]]` links across the entire vault automatically.
- **Pure Monochrome + Restrained Semantic Color:**
  - Themes: **Obsidian** (dark) and **Paper** (light).
  - Color modes: **Accents** (subtle warm ember for active work, calm green for completed) or **Pure B&W**.
- **Bilingual UI (English / Russian):** Defaults to English with a 1-click live switch to Russian inside **View → Language**.
- **Safe Demo Mode:** Opens with a non-destructive demo constellation so you can explore right away without overwriting your files.

### Screenshots

<p align="center">
  <img src="docs/screenshots/graph-3d-dark.png" alt="mind-os 3D Orbital Constellation Graph" width="100%" />
  <br />
  <sub><strong>3D Orbital Graph</strong> — Obsidian dark theme with depth perspective, live wikilink beams, and outer inbox comets</sub>
</p>

| Paper Light Theme · Markdown Editor | Editor Mode · File Explorer & Inbox |
| :---: | :---: |
| ![Paper Light Theme & Markdown Editor](docs/screenshots/split-light.png) | ![Editor Mode with File Explorer and Inbox](docs/screenshots/editor-dark.png) |

### Download & Install

#### macOS (Desktop App — recommended)
1. Download the `.dmg` installer from **[GitHub Releases](https://github.com/Alizhan-T/mind-os/releases)** (`arm64` for Apple Silicon M1–M4, `x64` for Intel).
2. Open the `.dmg` and drag **mind-os** into **Applications**.
3. *(First launch of an unsigned open-source app)*: if macOS shows a security prompt, right-click **mind-os** in Applications → **Open** (or allow it in **System Settings → Privacy & Security**).
   If macOS says the app **“is damaged and can’t be opened”** (common for unsigned Apple Silicon builds), run in Terminal: `xattr -cr /Applications/mind-os.app`
4. Click **.md Folder** (`⌘O`) to open or create your local Markdown vault folder.

#### Windows (Desktop App — recommended)
1. Download `mind-os Setup x.x.x.exe` (installer) or the portable `.exe` from **[GitHub Releases](https://github.com/Alizhan-T/mind-os/releases)**.
2. Run the installer (if Windows SmartScreen prompts for an unsigned open-source app, click **More info → Run anyway**).
3. Launch **mind-os** from Start Menu / Desktop and click **.md Folder** (`Ctrl+O`) to pick your local `.md` folder.

#### Web / PWA (No download needed — Windows, macOS, iOS, Android)
- Open **https://alizhan-t.github.io/mind-os/**.
- **Windows / macOS (Chrome / Edge):** click **Install** in the top-right corner (Chrome/Edge also support opening a real local `.md` folder directly from the browser!).
- **macOS (Safari 14+):** **File → Add to Dock…**
- **iOS (Safari):** **Share → Add to Home Screen** · **Android (Chrome):** **⋮ → Install app**.

#### Run or Build from Source
```bash
git clone https://github.com/Alizhan-T/mind-os.git
cd mind-os
npm install
npm start          # launch desktop app locally
npm run dist       # build installer for your OS
```
To publish installers for macOS, Windows, and Linux automatically via GitHub Actions:
```bash
git tag v1.0.0 && git push --tags
```

### Shortcuts

- `⌘1` / `⌘2` / `⌘3` (or `Ctrl`) — Graph / Split / Editor mode
- `⌘E` — Toggle Edit / Reading view
- `⌘O` — Open local `.md` vault folder
- `⌘N` / `N` — New note
- `⌘K` / `/` — Quick search & create note
- `⌘S` — Save immediately to disk
- `F` — Focus selected node · `R` — Reset camera · `Space` — Pause motion · `Esc` — Close panel

### Privacy & Data

This repository contains no personal user data. Everything stays 100% local — either as plain `.md` files in your chosen folder on disk or in your browser's `localStorage`.

---

<a id="русский"></a>
## Русский

Минималистичное локальное приложение для заметок в Markdown и управления проектами в духе Obsidian — настоящая папка с `.md`-файлами на диске, полноценный Markdown-редактор и 3D/2D орбитальный граф-созвездие.

### Возможности

- **Настоящая папка с `.md`-файлами (совместимо с Obsidian):** выбери любую папку на Mac или Windows — подойдёт даже уже существующее хранилище Obsidian. Каждая заметка хранится как обычный `.md`-файл со стандартным YAML frontmatter (`status`, `next`), сторонние поля frontmatter сохраняются, а удаление безопасно переносит файл в Корзину.
- **3 режима работы (`⌘1` / `⌘2` / `⌘3`):**
  - **Граф** — полноэкранное 3D/2D созвездие с кэшируемыми спрайтами свечения (60–120 FPS), глубиной перспективы и перелётом в режиме **Фокус (`F`)**.
  - **Сплит** — живой 3D/2D граф слева + полноценный редактор справа (новые строки и `[[ссылки]]` сразу появляются на графе).
  - **Редактор** — чистое пространство для письма с боковым проводником файлов, поиском, фильтрами по статусу и входящими.
- **Markdown-редактор и режим чтения (`⌘E`):**
  - панель форматирования, отступы `Tab`, `⌘B`/`⌘I`, `#теги`, блоки кода и цитаты;
  - **интерактивные чеклисты (`- [ ]` / `- [x]`):** галочки можно отмечать прямо в режиме чтения — изменения сразу пишутся в `.md`-файл;
  - **автообновление `[[ссылок]]`:** при переименовании заметки переименовывается сам `.md`-файл и автоматически обновляются все `[[Старое имя]]` во всём хранилище.
- **Чистый чёрно-белый стиль + грамотные акценты:**
  - темы **Обсидиан** (тёмная) и **Бумага** (светлая);
  - режим цвета **Акценты** (тёплый сигнал для `В работе`, спокойный зелёный для `Готово`) или **Чистый ч/б**.
- **Двуязычный интерфейс (English / Русский):** по умолчанию открывается на английском (как Obsidian) с переключением на русский в один клик через **View → Language** (**Вид → Язык**).
- **Безопасное демо:** при первом запуске открывается демонстрационное созвездие — оно никогда не перезаписывает твои файлы.

### Скриншоты

| 3D-граф · Тема Обсидиан | Сплит · Светлая тема Бумага |
| :---: | :---: |
| ![3D-граф в тёмной теме Обсидиан](docs/screenshots/graph-3d-dark.png) | ![Режим Сплит в светлой теме Бумага](docs/screenshots/split-light.png) |

| Режим Редактор · Проводник и Входящие | Сплит · Режим чтения и обратные ссылки |
| :---: | :---: |
| ![Режим Редактор с проводником файлов](docs/screenshots/editor-dark.png) | ![Режим Сплит в тёмной теме Обсидиан](docs/screenshots/split-dark.png) |

### Скачать и установить

#### macOS (десктопное приложение — рекомендуется)
1. Скачай `.dmg` из раздела **[GitHub Releases](https://github.com/Alizhan-T/mind-os/releases)** (`arm64` для Apple Silicon M1–M4, `x64` для Intel).
2. Открой `.dmg` и перетащи **mind-os** в папку **Программы (Applications)**.
3. *(При первом запуске неподписанного open-source приложения)*: если macOS покажет предупреждение безопасности, нажми правой кнопкой по **mind-os** в Программах → **Открыть** (или разреши в **Системные настройки → Конфиденциальность и безопасность**).
   Если macOS пишет, что приложение **«повреждено»** (так бывает с неподписанными сборками на Apple Silicon), выполни в Терминале: `xattr -cr /Applications/mind-os.app`
4. Нажми **«Папка .md»** (`⌘O`), чтобы выбрать или создать папку хранилища на диске.

#### Windows (десктопное приложение — рекомендуется)
1. Скачай `mind-os Setup x.x.x.exe` (установщик) или portable-версию из **[GitHub Releases](https://github.com/Alizhan-T/mind-os/releases)**.
2. Запусти установщик (если Windows SmartScreen покажет предупреждение для неподписанного open-source приложения, нажми **Подробнее → Выполнить в любом случае**).
3. Открой **mind-os** из меню «Пуск» и нажми **«Папка .md»** (`Ctrl+O`), чтобы подключить свою локальную папку с `.md`-файлами.

#### Веб-версия / PWA (без скачивания — Windows, macOS, iOS, Android)
- Открой **https://alizhan-t.github.io/mind-os/**.
- **Windows / macOS (Chrome / Edge):** нажми **«Установить»** в правом верхнем углу (в Chrome/Edge прямо из браузера тоже можно открыть реальную локальную папку `.md`).
- **macOS (Safari 14+):** **Файл → Добавить в Dock…**
- **iOS (Safari):** **Поделиться → На экран «Домой»** · **Android (Chrome):** **⋮ → Установить приложение**.

#### Запуск и сборка из исходников
```bash
git clone https://github.com/Alizhan-T/mind-os.git
cd mind-os
npm install
npm start          # запустить десктоп-приложение локально
npm run dist       # собрать установщик под свою систему
```
Автосборка установщиков для macOS, Windows и Linux в GitHub Releases запускается по тегу:
```bash
git tag v1.0.0 && git push --tags
```

### Горячие клавиши

- `⌘1` / `⌘2` / `⌘3` (или `Ctrl`) — Граф / Сплит / Редактор
- `⌘E` — переключить Правку / Чтение
- `⌘O` — открыть папку хранилища `.md`
- `⌘N` / `N` — новая заметка
- `⌘K` / `/` — быстрый поиск и создание заметки
- `⌘S` — сохранить на диск
- `F` — фокус на узле · `R` — сброс камеры · `Space` — пауза · `Esc` — закрыть панель

### Приватность и данные

В репозитории нет личных данных. Все заметки хранятся только у тебя — в виде обычных `.md`-файлов в выбранной папке на диске (или локально в браузере в веб-версии).

---

## License / Лицензия

[MIT](LICENSE) © 2026 Alizhan Toleukhan
