# EasyPeasy Interactive — Project Bible

_Last updated: 2026-06-25_

---

## What This Is

A fully local, private web app that forces deep internalisation of the **EasyPeasy** method (Allen Carr's Easy Way adapted for porn addiction — CC-BY-SA open source). Not a summary — a structured de-brainwashing tool. Content sourced from the real book (53,000-word PDF, extracted and read in full before authoring).

The core insight: the method fails when people read it passively. This app makes you reconstruct every idea yourself, bind it to your own history, then defend it against a live AI adversary that genuinely argues for the addiction using your own words against you.

---

## How to Run

```
powershell -ExecutionPolicy Bypass -File serve.ps1
```
Open `http://localhost:8123`. Or just open `index.html` directly (works in most browsers).

On first load: paste a **Groq API key** (`gsk_...`). Get one free at **console.groq.com → API Keys** (no card, no billing required).

---

## File Structure

```
easypeasy-interactive/
├── index.html          App shell: #app mount, #topbar, settings modal, PWA manifest/meta
├── css/styles.css      Full design system (+ chat, benefits, REWIRE blocks)
├── js/
│   ├── storage.js      localStorage wrapper — LOAD FIRST
│   ├── svg.js          SVG illustrations — window.SVG
│   ├── curriculum.js   12 modules — window.CURRICULUM, PASS_THRESHOLD, OVERALL_THRESHOLD
│   ├── claude.js       Groq API client — window.Claude (scoreQuiz, adversaryReply, scoreModule, generateDoc, generateBlueprint)
│   ├── ui.js           Render helpers — window.UI
│   ├── app.js          State machine — all views, routing, gating (+ renderPDFView)
│   ├── chat.js         Floating AI Companion widget (knows book + journey)
│   └── benefits.js     Right-edge "WHY QUIT" drawer — 16 science/quote/voice cards
├── serve.ps1           PowerShell static server (port 8123, no Node needed)
├── README.md           End-user setup instructions
└── progress.md         This file
```

Scripts load in order: storage → svg → curriculum → claude → ui → app → chat → benefits.
The chat/benefits widgets mount to `<body>` (outside `#app`) so they persist across all views.

---

## Architecture: Key Decisions

- **No build step.** Pure HTML/CSS/vanilla JS. `window.X` globals passed between files. Deliberate — zero tooling friction.
- **No backend.** Everything runs in the browser. Groq API called directly from JS.
- **localStorage only.** All personal data (answers, scores, transcripts) stays on the user's machine. Nothing uploaded.
- **Groq API** (`llama-3.3-70b-versatile`, free tier). Was originally Anthropic Claude Sonnet, then attempted Google Gemini (failed — Google's new `AQ.` auth keys require Cloud Console API enablement that never propagated). Groq works instantly, no billing.

---

## Design System (`css/styles.css`)

### CSS Variables (key ones)
```css
--paper: #f6f2ea        /* warm off-white background */
--paper-sunk: #ede8de   /* slightly darker paper for rings/inputs */
--ink: #20242c          /* tinted near-black — NEVER pure black */
--green: #2f6f5e        /* freedom / pass states */
--clay: #b1503f         /* adversary / trap / danger */
--amber: #b07d2e        /* warnings / mid scores */

--font-display: "Fraunces"   /* headings — old-style serif */
--font-read:    "Spectral"   /* body/prose — reading serif */
--font-ui:      "Manrope"    /* UI elements — geometric grotesk */
```

### Key CSS Classes
- `.view` — full-width page container
- `.view--wide` — wider variant for path/final screens
- `.module`, `.module--done`, `.module--active` — path screen buttons
- `.stage__bar`, `.stage__pill`, `.stage__pill--on`, `.stage__pill--ok` — progress pills
- `.msg`, `.msg--them`, `.msg--me`, `.msg--note` — debate chat bubbles
- `.score__ring` — SVG progress ring
- `.feedback`, `.feedback--weak` — score feedback boxes
- `.verdict`, `.verdict--win` — end-of-challenge verdict
- `.composer` — debate input area
- `.btn--clay` — adversary/danger action button
- `.typing` — animated 3-dot indicator
- `.alert` — error message box

---

## Curriculum Structure (`js/curriculum.js`)

`window.CURRICULUM` is an array of 12 module objects. `window.PASS_THRESHOLD = 70`. `window.OVERALL_THRESHOLD = 75`.

Each module:
```js
{
  id: 'trap',             // unique string key, used in localStorage
  n: 1,                   // display number
  illus: 'trap',          // key into window.SVG
  title: 'The Sinister Trap',
  subtitle: 'One-line framing shown on path and in stage header',
  thesis: 'Core claim in one sentence — fed to the AI examiner as rubric',

  teach: [                // array of HTML strings (paragraphs)
    '<p>Text with <span class="accent">highlights</span> and <em>emphasis</em>.</p>',
    // ...
  ],

  personalise: [          // exactly 3 questions
    {
      id: 'first',        // used as localStorage key within module answers
      short: 'first time vs. expectation',  // shown in adversary digest
      q: 'Full question text shown to user',
      placeholder: 'Hint text for textarea'
    },
    // ...
  ],

  quiz: {
    question: 'The question the user must answer in their own words',
    keyPoints: [          // rubric for the AI examiner
      'Point 1 a strong answer covers',
      'Point 2',
      // ...
    ]
  },

  challenge: {
    stance: 'System prompt instruction for the adversary — what angle to argue',
    opener: 'The adversary\'s opening line shown immediately (no API call needed)'
  }
}
```

### The 12 Modules (in order)
1. `trap` — The Sinister Trap
2. `monsters` — The Little Monster & The Big Monster
3. `shoe` — Pleasure, or a Crutch?
4. `redline` — Crossing the Red Line
5. `brainwash` — Brainwashing & Why Willpower Fails
6. `crutches` — The False Crutches
7. `void` — What Am I Giving Up? (The Beautiful Void)
8. `willpower` — The Willpower Method vs. The Easy Way
9. `casual` — The Casual & Scrolling User
10. `easyway` — The Easy Way to Stop
11. `withdrawal` — The Withdrawal Period & Relapse
12. `instructions` — The Instructions, Affirmations & AVRT

---

## Storage Schema (`js/storage.js`)

Three localStorage keys:

### `ep_api_key`
Plain string. The Groq API key.

### `ep_progress`
```json
{
  "trap": {
    "status": "locked",
    "score": 82,
    "quizScore": 78,
    "quizAnswer": "The trap works by...",
    "challengeWon": true,
    "transcript": [
      { "role": "adversary", "text": "..." },
      { "role": "user", "text": "..." }
    ],
    "verdict": "Bulletproof.",
    "feedback": "Strong grasp of...",
    "weakest": "Could expand on..."
  }
}
```

`Store.setModule(id, patch)` **merges** (Object.assign) — never replaces. Safe to call at any stage without losing earlier data.

### `ep_answers`
```json
{
  "trap": {
    "first": "User's answer to question with id 'first'",
    "second": "...",
    "third": "..."
  }
}
```

### Key Store methods
```js
Store.getKey() / Store.setKey(k) / Store.hasKey()
Store.moduleState(id)         // returns state or default empty object
Store.setModule(id, patch)    // merges patch into existing state
Store.getAnswers(id)          // { qid: text }
Store.setAnswer(id, qid, text)
Store.answersDigest()         // builds readable string of ALL saved answers for adversary
Store.reset()                 // clears progress + answers, keeps key
```

---

## Groq API Client (`js/claude.js`)

**Endpoint:** `https://api.groq.com/openai/v1/chat/completions`  
**Model:** `llama-3.3-70b-versatile`  
**Auth:** `Authorization: Bearer <key>` (standard OpenAI-compatible)

### Three AI roles

**1. Examiner (`Claude.scoreQuiz`)** — scores quiz answer 0–100  
Returns `{ score, feedback, missing }`  
System prompt tells it to reward genuine understanding, penalise keyword-dropping.

**2. Adversary (`Claude.adversaryReply`)** — one debate turn  
Returns `{ message, userWon, critique }`  
System prompt includes `Store.answersDigest()` as ammunition.  
History format: `[{ role: 'adversary'|'user', text }]`  
Role mapping for API: `adversary → 'assistant'`, `user → 'user'`  
When history is empty: seeds with a user turn (`'Open the challenge...'`) so model responds as opener.  
When history starts with adversary turn (normal case after first call): maps directly — OpenAI-compatible APIs accept `[system, assistant, user, ...]` order.

**3. Final Examiner (`Claude.scoreModule`)** — holistic module score  
Returns `{ score, verdict, feedback, weakest }`  
Weighs quiz answer + full debate transcript together.

### Error handling
- `401` → "key rejected" — re-enables button
- `429` → "rate limited" — user retries
- Network error → "check connection"
- `extractJSON(text)` — strips markdown fences, slices `{...}`, strips trailing commas before parsing. Fallback for when model wraps JSON in prose.

---

## App State Machine (`js/app.js`)

All view functions are in one IIFE. Key globals used: `window.CURRICULUM`, `window.UI`, `window.SVG`, `window.Store`, `window.Claude`.

### Routing logic (`openModule`)
```
moduleState.score != null       → renderScore(m, review=true)   // completed → review
moduleState.challengeWon &&
  score == null                 → renderScore(m)                 // tab-close recovery
otherwise                       → renderTeach(m)                 // fresh start
```

### 5 stage functions
Each accepts `(m, review)`. When `review=true`:
- `stageShell` renders all 5 pills as `<button data-goto="stage">` (clickable navigation)
- `wireReviewPills(node, m)` wires those buttons to navigate between stages
- Content is read-only (textareas get `readonly`, no submit buttons, no API calls)
- Exception: `renderScore(m, review=true)` reads from `Store.moduleState()` directly — no API call

### Review mode pill navigation
```
Teach pill      → renderTeach(m, true)
Personalise pill → renderPersonalise(m, true)   // shows saved answers readonly
Quiz pill       → renderQuiz(m, true)            // shows saved answer + quizScore
Challenge pill  → renderChallenge(m, true)       // replays saved transcript
Score pill      → renderScore(m, true)           // shows stored score ring + verdict
```

### Gating
- `moduleUnlocked(i)`: index 0 always open; index N requires `C[N-1].score >= 70`
- Final dashboard: all 12 done AND `overallScore() >= 75`
- Progress bar in topbar: `doneCount() / 12 * 100%`

### Quiz double-bind prevention
Quiz submit button is rebuilt from scratch each time (`actions.innerHTML = ...`) rather than adding a new listener to the existing button. Prevents stale handlers stacking on retry.

---

## SVG Illustrations (`js/svg.js`)

`window.SVG` — named exports, all use CSS variables for colour:

| Key | Used in module |
|-----|---------------|
| `trap` | trap |
| `monsters` | monsters |
| `shoe` | shoe |
| `redline` | redline |
| `brain` | brainwash |
| `crutches` | crutches |
| `voidArt` | void |
| `willpower` | willpower |
| `casual` | casual |
| `key` | easyway + onboarding hero |
| `revelation` | instructions + final dashboard |
| `avrt` | instructions |
| `lock` | 16px inline glyph (locked modules) |
| `check` | 14px inline glyph (done modules) |

---

## Companion Layer (chat, benefits)

Two persistent widgets mount to `<body>` and survive every view (`UI.mount` only swaps `#app`):

**1. AI Companion (`js/chat.js`)** — bottom-right floating chat. Talks to Groq directly. `buildSystem()` rebuilds a fresh system prompt every send from localStorage: full 12-module book text + `EXTRA_CHAPTERS` + live `userSection()` (progress/answers). History capped at 100 msgs (`ep_chat`).

**2. Why-Quit drawer (`js/benefits.js`)** — right-edge "WHY QUIT" tab → draggable/resizable drawer. 16 hardcoded `BENEFITS`, each a 3-layer card: **science** / **EasyPeasy quote** / **ex-user voice** + credit. "Real talk", not bullet lists.

> **Removed 2026-06-25:** A "Rewire" feature (full-screen page: activities intake → AI full-day routine + 30-day blueprint → timeline tracker, streak, urge tool, reminders, PWA/Web-Push scaffold) was built then deleted at the user's request. If revived: it was `js/rewire.js` + `Claude.generateBlueprint` + extra `Store` keys (`ep_discovery`/`ep_blueprint`/`ep_habits`/`ep_triggers`/`ep_relapses`/`ep_reminders`) + `manifest.webmanifest`/`sw.js`/`api/`/`vercel.json`. Watch the dates-are-local rule (`toISOString().slice(0,10)` is UTC and broke streaks off-UTC).

## Storage Keys (`js/storage.js`)

`ep_api_key`, `ep_progress`, `ep_answers`, plus `ep_chat` (chat history, added with chat.js). `Store.reset()` clears progress + answers.

## Known Gotchas / History

- **Google Gemini AQ. keys don't work with `?key=` query param** — they need `Authorization: Bearer`. Even with Bearer they returned `API_KEY_SERVICE_BLOCKED` due to Google Cloud project API enablement not propagating. Abandoned in favour of Groq.
- **Quiz double-binding bug** — fixed by rebuilding `#quiz-actions` innerHTML fresh on retry instead of adding listeners to existing elements.
- **Tab-close recovery** — `finish(won)` in the challenge saves transcript + `challengeWon` to localStorage the moment the user wins. `renderScore` is the only thing that wasn't called. `openModule` now detects `challengeWon && score == null` and jumps straight to scoring.
- **Groq role order** — OpenAI-compatible APIs accept `[system, assistant, user]` order (adversary first). Unlike Gemini which required strictly alternating user/model starting with user.
- **`extractJSON`** — model sometimes wraps JSON in markdown or adds trailing commas. Tolerant parser handles both.

---

## Known Limitations

- No re-take option — can review completed modules but not redo the challenge
- No export/backup — clearing browser storage loses all progress
- No dark mode
- Groq safety filters may occasionally refuse the adversary role — just retry
- No offline mode — AI stages require internet; teach/personalise work offline

---

## Possible Next Steps

1. **Retake challenge** — "Fight again" button in review mode (re-runs challenge + re-scores)
2. **Progress export/import** — JSON download + upload to survive browser clears
3. **Withdrawal journal** — daily log tied to module 11 (the book recommends daily practice)
4. **Streak counter** — days clean, shown on path screen
5. **Mobile keyboard UX** — debate composer gets pushed by iOS virtual keyboard
