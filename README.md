# ReadHelper

A lightweight, browser-based reading tool. Paste any text and read it in a clean, distraction-free environment with full control over how it looks.

I vibe-coded this out of frustration with social apps that treat readability as an afterthought.

---

## Features

- **Paste and read** — paste any text into the modal and it renders immediately in a clean reading area
- **Font size control** — a slider lets you scale text from 12px to 32px
- **Bold toggle** — make the entire text bold for easier reading at a glance
- **Dark mode** — switch between light and dark themes
- **RTL / LTR toggle** — manually switch text direction; Arabic and other RTL scripts are auto-detected on load
- **New Text** — clear the current text and start over without refreshing the page
- **Keyboard shortcut** — press `Ctrl+Enter` (or `Cmd+Enter` on Mac) inside the textarea to load text without reaching for the mouse

---

## Usage

1. Open `index.html` in any modern browser — no build step, no dependencies, no internet required
2. Click **Paste Text to Read**
3. Paste your text and click **Load Text** (or press `Ctrl+Enter`)
4. Use the controls panel to adjust font size, toggle bold, switch themes, or flip text direction

---

## Project Structure

```
readhelper/
├── index.html   # Markup and layout
├── style.css    # All styling, theming, and responsive rules
├── script.js    # App logic, state management, and event handling
└── README.md
```

No frameworks, no build tools, no dependencies. Plain HTML, CSS, and JavaScript.

---

## Design Decisions

**State object** — all UI state (dark mode, RTL, bold, font size, current text) lives in a single `AppState` object. This makes it easy to read, reset, or extend.

**DOM caching** — all element references are collected once in an `elements` object at startup rather than queried repeatedly during interactions.

**Auto RTL detection** — on text load, a Unicode range check scans for Arabic, Hebrew, and other RTL scripts and sets direction automatically. The user can always override it manually.

**Bold as a class** — bold is applied via a CSS class (`.bold`) on the reading area rather than inline styles, keeping the styling declarative and consistent with the rest of the theming approach.

**Reset is clean** — "New Text" resets all active toggles (RTL, bold) in addition to clearing the text, so each session starts from a predictable default state.
