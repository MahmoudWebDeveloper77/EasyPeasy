# EasyPeasy Interactive

A private, local web app that helps you *deeply internalise* the **EasyPeasy** method (the open-source Allen Carr–style approach to quitting porn) — not by summarising it, but by making you reconstruct and defend every idea yourself.

For each of the 12 core concepts you go through five stages:

1. **Teach** — the concept in the book's own voice.
2. **Personalise** — questions that bind the idea to *your* real history (saved locally).
3. **Quiz** — restate the mechanism in your own words; an AI examiner checks real understanding.
4. **Challenge** — an AI adversary *defends the addiction* with the strongest, most tempting arguments (using your own saved answers against you). You rebut until it concedes.
5. **Score** — an honest comprehension **%** for the concept, plus your weakest point.

Locks open in order (the book's "combination lock — no skipping" rule). At 75%+ overall, your **freedom blueprint** — the instructions and affirmations — unlocks.

## Privacy

Everything lives on your machine. Your reflections and progress are stored in this browser's `localStorage`. The only thing that ever leaves your computer is the minimum text needed for a single challenge turn or score, sent directly to the Anthropic API using your own key. Nothing is uploaded anywhere else.

## Setup

1. Get a **free** Google AI Studio key at <https://aistudio.google.com> → **Get API key**. No billing required.
2. Open the app (see below).
3. Paste your key on the welcome screen. It is stored only in this browser.

The app uses Google Gemini 2.0 Flash. The free tier (no billing required) covers far more usage than you'll need.

## Running it

**Easiest:** double-click `index.html` to open it in your browser.

If your browser blocks the API call from a `file://` page (some do, for security), serve the folder over a local web server instead — any one of these from inside the `easypeasy-interactive` folder:

```bash
# Python 3
python -m http.server 8000

# Node
npx serve .

# PHP
php -S localhost:8000
```

Then open <http://localhost:8000>.

## Resetting

Open **Settings** (gear icon, top-right) → **Reset all my progress**. This clears your module scores and saved reflections but keeps your API key.

## Files

| File | Purpose |
|------|---------|
| `index.html` | App shell, top bar, settings modal |
| `css/styles.css` | Design system |
| `js/curriculum.js` | The 12 modules, sourced from the book |
| `js/claude.js` | Anthropic API client (Adversary + Examiner roles) |
| `js/storage.js` | Local persistence |
| `js/svg.js` | Custom illustrations |
| `js/ui.js` | Render helpers |
| `js/app.js` | The stage state machine + gating |

This app is a study companion, not medical advice. The book itself is CC-BY-SA, open source.
