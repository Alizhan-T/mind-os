# mind-os

[English](#english) · [Русский](#русский)

**Live App / Открыть онлайн:** https://alizhan-t.github.io/mind-os/

---

<a id="english"></a>
## English

A minimalist 3D/2D orbital knowledge graph and project manager inspired by Obsidian. Runs directly in the browser, installs as a standalone PWA, and works completely offline.

### Features

- **3D Space & 2D Map:** Orbit your constellation freely in 3D (`Shift` + drag or right-drag to pan, scroll or pinch to zoom), or switch to a flat 2D map from the **Вид** (View) menu.
- **Pure Monochrome + Restrained Semantic Color:**
  - Two neutral themes — **Obsidian** (dark) and **Paper** (light).
  - Color modes — **Accents** (subtle warm ember for active work, calm green for completed) or **Pure B&W**.
  - Live sliders for filament web density and core glow intensity.
- **Living Graph Driven by Your Notes:**
  - Every line inside a node's notes becomes a satellite star orbiting its hub.
  - `[[Node Name]]` links shoot beams directly from those note-stars, build backlinks, and let you create new nodes from unresolved links in one click.
  - **Inbox** items drift along the outer orbit as comets and convert into nodes in a single click.
- **Safe Demo Mode:** First-time visitors open into a non-destructive demo constellation (`Начать своё` switches cleanly to your own blank workspace; previewing demo later never overwrites your real notes).
- **Offline PWA:** Install directly on Windows, macOS, iOS, or Android with zero build tools or dependencies.
- **Obsidian Compatible:** Export any single node (with YAML frontmatter) or the full vault summary to `.md`, plus full `.json` backup and import.

### Installation & Usage

No build steps or dependencies required — `mind-os` runs in the browser and can be installed as an offline app (PWA).

#### Windows

**Option 1 — Install as an app (PWA, recommended)**
1. Open **https://alizhan-t.github.io/mind-os/** in **Google Chrome** or **Microsoft Edge**.
2. Click **«Установить»** (Install) in the top-right corner of the app — or click the install icon on the right side of the browser address bar → **Install**.
3. `mind-os` will be added to the **Start Menu** and Desktop as a standalone offline app.

**Option 2 — Download and run locally**
1. Click **Code → Download ZIP** on GitHub and extract the folder anywhere (e.g. `Documents\mind-os`).
2. Double-click **`index.html`** to open `mind-os` directly in your browser.
3. *(Optional, to install as a local PWA)*: open **PowerShell** in the folder and run:
   ```powershell
   python -m http.server 8765
   ```
   Then open `http://localhost:8765` in your browser and click **Install**.

#### macOS

**Option 1 — Install as an app (PWA, recommended)**
- **Google Chrome / Edge / Brave:**
  1. Open **https://alizhan-t.github.io/mind-os/**.
  2. Click **«Установить»** (Install) in the top-right corner or the install icon in the address bar.
  3. `mind-os` will appear in **Applications / Launchpad** and your **Dock**, ready for offline use.
- **Safari (macOS Sonoma 14+):**
  1. Open **https://alizhan-t.github.io/mind-os/** in Safari.
  2. In the menu bar, choose **File → Add to Dock…** → **Add**.

**Option 2 — Download and run locally**
1. Click **Code → Download ZIP** (or clone via Terminal):
   ```bash
   git clone https://github.com/Alizhan-T/mind-os.git
   cd mind-os
   ```
2. Double-click **`index.html`** in Finder to launch it directly in your browser.
3. *(Optional, for local PWA install)*: run inside the folder:
   ```bash
   python3 -m http.server 8765
   ```
   Open `http://localhost:8765` and install to Dock / Applications.

#### iPhone / Android

- **iOS (Safari):** Open **https://alizhan-t.github.io/mind-os/** → tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** Open **https://alizhan-t.github.io/mind-os/** → tap **Install** in the app or **⋮ → Install app**.

### Controls & Shortcuts

- **Drag:** Rotate in 3D (pan in 2D)
- **`Shift` + Drag / Right-Drag:** Pan in 3D
- **Scroll / Two-finger pinch:** Zoom
- `/` or `⌘K` / `Ctrl+K` — Quick search & create node
- `N` — New node
- `F` — Focus mode on selected node
- `R` — Reset camera view
- `Space` — Pause / resume orbital motion
- `Esc` — Close drawer or exit focus mode

### Privacy & Data

This repository contains no personal user data. All notes are stored strictly locally in your browser's `localStorage` and are never sent to any server. Use **Вид → Экспорт / Импорт JSON** to back up or transfer your vault.

---

<a id="русский"></a>
## Русский

Минималистичный 3D/2D орбитальный граф знаний и проектов в духе Obsidian. Работает в браузере, устанавливается как PWA-приложение и функционирует офлайн.

### Возможности

- **3D космос и 2D карта:** вращай созвездие в 3D мышкой или пальцем (`Shift`/ПКМ — сдвиг, колесо или щипок двумя пальцами — масштаб) либо переключись на плоскую 2D-карту в меню **Вид**.
- **Чистый чёрно-белый минимализм + грамотные акценты:**
  - две темы — **Обсидиан** (тёмная) и **Бумага** (светлая);
  - режим цвета — **Акценты** (тонкий тёплый сигнал для `В работе`, спокойный зелёный для `Готово`) или **Чистый ч/б**;
  - ползунки плотности паутины и свечения.
- **Живой граф из заметок:**
  - каждая строка внутри заметки превращается в звезду-спутник вокруг узла;
  - ссылки `[[Название]]` тянут лучи прямо от конкретных звёзд-строк, строят обратные ссылки и позволяют создавать новые узлы из ссылок в один клик;
  - **Входящие** скользят по внешней орбите в виде комет и одним нажатием переводятся в узел.
- **Безопасное демо:** при первом открытии показывается демонстрационная галактика, которая не сохраняется в твоё хранилище — кнопка **«Начать своё»** открывает чистое личное пространство, а **Вид → Показать демо** никогда не затирает твои заметки.
- **PWA и офлайн:** устанавливается на телефон (iOS / Android) или компьютер (macOS / Windows / Linux) прямо из браузера — работает без интернета.
- **Совместимость с Obsidian:** экспорт любого узла или всей сводки в `.md`, а также резервное копирование и перенос в `.json`.

### Установка и запуск

Сборка и сторонние зависимости не нужны — `mind-os` работает прямо в браузере и устанавливается как отдельное офлайн-приложение (PWA).

#### Windows

**Вариант 1 — установить как приложение (PWA, рекомендуется)**
1. Открой **https://alizhan-t.github.io/mind-os/** в **Google Chrome** или **Microsoft Edge**.
2. Нажми кнопку **«Установить»** в правом верхнем углу приложения — или иконку установки в правой части адресной строки браузера → **Установить**.
3. `mind-os` появится в меню **Пуск** и на рабочем столе как отдельное окно без панели браузера и будет работать без интернета.

**Вариант 2 — скачать и открыть локально**
1. На странице репозитория нажми **Code → Download ZIP** и распакуй архив в любую папку (например, `Documents\mind-os`).
2. Дважды кликни по файлу **`index.html`** — приложение сразу откроется в браузере.
3. *(Опционально, для локальной установки PWA)*: открой **PowerShell** в папке проекта и запусти локальный сервер:
   ```powershell
   python -m http.server 8765
   ```
   Затем открой в браузере `http://localhost:8765` и нажми **«Установить»**.

#### macOS

**Вариант 1 — установить как приложение (PWA, рекомендуется)**
- **В Google Chrome / Edge / Brave:**
  1. Открой **https://alizhan-t.github.io/mind-os/**.
  2. Нажми **«Установить»** в правом верхнем углу (или иконку установки в адресной строке).
  3. Приложение появится в **Applications / Launchpad** и в **Dock** и будет работать офлайн.
- **В Safari (macOS Sonoma 14 и новее):**
  1. Открой **https://alizhan-t.github.io/mind-os/** в Safari.
  2. В верхнем меню выбери **Файл → Добавить в Dock…** (**File → Add to Dock…**) → **Добавить**.

**Вариант 2 — скачать и открыть локально**
1. Нажми **Code → Download ZIP** (или клонируй репозиторий через Терминал):
   ```bash
   git clone https://github.com/Alizhan-T/mind-os.git
   cd mind-os
   ```
2. Открой **`index.html`** двойным кликом в Finder — приложение сразу заработает в браузере.
3. *(Опционально, для локальной установки PWA)*: запусти в папке проекта:
   ```bash
   python3 -m http.server 8765
   ```
   Открой `http://localhost:8765` в браузере и установи приложение в Dock / Applications.

#### iPhone / Android

- **iOS (Safari):** открой **https://alizhan-t.github.io/mind-os/** → нажми **«Поделиться»** → **«На экран "Домой"»**.
- **Android (Chrome):** открой **https://alizhan-t.github.io/mind-os/** → нажми **«Установить»** в приложении или меню **⋮ → «Установить приложение»**.

### Управление и горячие клавиши

- **Перетаскивание:** вращение в 3D (в 2D — сдвиг)
- **`Shift` + перетаскивание / ПКМ:** сдвиг в 3D
- **Колесо мыши / щипок двумя пальцами:** масштаб
- `/` или `⌘K` / `Ctrl+K` — быстрый поиск и создание узла
- `N` — новый узел
- `F` — режим фокуса на узле
- `R` — сброс вида
- `Space` — пауза / запуск движения
- `Esc` — закрыть панель или выйти из фокуса

### Приватность и данные

В репозитории нет пользовательских данных. Все заметки хранятся только локально в `localStorage` твоего браузера и никуда не отправляются. Для резервной копии или переноса используй **Вид → Экспорт / Импорт JSON**.

---

## License / Лицензия

[MIT](LICENSE) © 2026 Alizhan Toleukhan
