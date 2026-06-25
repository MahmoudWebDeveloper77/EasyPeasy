/* ============================================================
   app.js — the state machine. Drives every view and gates the
   module-by-module loop: Teach → Personalise → Quiz → Challenge
   → Score, then the final dashboard.
   ============================================================ */
(function () {
  'use strict';

  var C = window.CURRICULUM, UI = window.UI, SVG = window.SVG, Store = window.Store, Claude = window.Claude;
  var PASS = window.PASS_THRESHOLD, OVERALL = window.OVERALL_THRESHOLD;

  function idx(id) { return C.findIndex(function (m) { return m.id === id; }); }
  function moduleUnlocked(i) {
    if (i <= 0) return true;
    var prev = C[i - 1];
    var st = Store.moduleState(prev.id);
    return st.score != null && st.score >= PASS;
  }
  function doneCount() { return C.filter(function (m) { return Store.moduleState(m.id).score != null && Store.moduleState(m.id).score >= PASS; }).length; }
  function overallScore() {
    var scored = C.map(function (m) { return Store.moduleState(m.id).score; }).filter(function (s) { return s != null; });
    if (!scored.length) return null;
    return Math.round(scored.reduce(function (a, b) { return a + b; }, 0) / scored.length);
  }

  function refreshTopbar() {
    var bar = document.getElementById('topbar');
    if (!Store.hasKey() && doneCount() === 0) { bar.hidden = true; return; }
    bar.hidden = false;
    document.getElementById('topbar-progress-fill').style.width = (doneCount() / C.length * 100) + '%';
  }

  function errorAlert(err) {
    var msg = (err && err.message) ? err.message : 'Something went wrong. Try again.';
    return '<div class="alert" role="alert"><span aria-hidden="true">⚠</span><span>' + UI.esc(msg) + '</span></div>';
  }

  /* ---------------------- ONBOARDING ---------------------- */
  function renderOnboarding() {
    var node = UI.h(
      '<div class="view hero">' +
        '<div class="hero__art">' + SVG.key + '</div>' +
        '<span class="eyebrow">An interactive companion to the book</span>' +
        '<h1>Understand it until it is bulletproof.</h1>' +
        '<p class="lede">This is not a summary. It teaches each idea in the book’s own voice, makes it personal to <em>you</em>, then argues back — defending the addiction — until you can take it apart without flinching. Then it scores how well you really understand.</p>' +
        '<div class="hero__steps">' +
          '<div class="hero__step"><span class="hero__step-n">01</span><b>Teach</b><span>Each concept, clearly and vividly.</span></div>' +
          '<div class="hero__step"><span class="hero__step-n">02</span><b>Personalise</b><span>Bind every idea to your own history.</span></div>' +
          '<div class="hero__step"><span class="hero__step-n">03</span><b>Challenge</b><span>An adversary defends the addiction. You beat it.</span></div>' +
          '<div class="hero__step"><span class="hero__step-n">04</span><b>Score</b><span>A real, honest % of how deeply it landed.</span></div>' +
        '</div>' +
        '<div class="card keybox">' +
          '<label class="field" style="margin:0">' +
            '<span class="field__label">Add your Groq API key to begin</span>' +
            '<input id="ob-key" class="field__input" type="password" placeholder="gsk_..." autocomplete="off" spellcheck="false" />' +
            '<span class="field__hint">Powers the live challenge and scoring. Free tier — no billing, no credit card. Stored only in this browser, on this machine — nothing is uploaded anywhere else. <br>Get one free at console.groq.com → API Keys.</span>' +
          '</label>' +
          '<div id="ob-error"></div>' +
          '<div class="btn-row" style="margin-top:16px">' +
            '<button id="ob-start" class="btn btn--primary btn--lg btn--block">Begin the course</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    UI.mount(node);
    var input = node.querySelector('#ob-key');
    input.value = Store.getKey();
    var btn = node.querySelector('#ob-start');
    btn.addEventListener('click', async function () {
      var k = input.value.trim();
      var errBox = node.querySelector('#ob-error');
      errBox.innerHTML = '';
      if (!k) { errBox.innerHTML = errorAlert({ message: 'Please paste your API key first.' }); return; }
      Store.setKey(k);
      btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Checking key…';
      try {
        await Claude.testKey();
        refreshTopbar();
        renderPath();
      } catch (e) {
        btn.disabled = false; btn.textContent = 'Begin the course';
        errBox.innerHTML = errorAlert(e);
      }
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') btn.click(); });
  }

  /* ---------------------- PATH ---------------------- */
  function renderPath() {
    refreshTopbar();
    var ov = overallScore();
    var rows = C.map(function (m, i) {
      var st = Store.moduleState(m.id);
      var done = st.score != null && st.score >= PASS;
      var unlocked = moduleUnlocked(i);
      var active = unlocked && !done;
      var cls = 'module' + (done ? ' module--done' : active ? ' module--active' : '');
      var meta;
      if (done) meta = '<span class="chip chip--done">' + SVG.check + ' ' + st.score + '%</span>';
      else if (!unlocked) meta = '<span class="module__lock">' + SVG.lock + '</span>';
      else meta = '<span class="chip chip--active">Start</span>';
      return '<button class="' + cls + '" data-id="' + m.id + '" ' + (unlocked ? '' : 'disabled') + '>' +
        '<span class="module__num">' + (done ? SVG.check : m.n) + '</span>' +
        '<span class="module__body"><h3>' + UI.esc(m.title) + '</h3><p>' + UI.esc(m.subtitle) + '</p></span>' +
        '<span class="module__meta">' + meta + '</span>' +
      '</button>';
    }).join('');

    var finalUnlocked = doneCount() === C.length && ov != null && ov >= OVERALL;
    var finalRow = '<button class="module ' + (finalUnlocked ? 'module--active' : '') + '" data-final="1" ' + (finalUnlocked ? '' : 'disabled') + ' style="margin-top:8px">' +
      '<span class="module__num">' + (finalUnlocked ? SVG.check : SVG.lock) + '</span>' +
      '<span class="module__body"><h3>Your freedom blueprint</h3><p>The instructions, affirmations & your verdict — unlocked at ' + OVERALL + '% overall.</p></span>' +
      '<span class="module__meta">' + (finalUnlocked ? '<span class="chip chip--active">Open</span>' : '<span class="module__lock">' + (ov == null ? '' : ov + '%') + '</span>') + '</span>' +
    '</button>';

    var node = UI.h(
      '<div class="view view--wide">' +
        '<div class="path__head">' +
          '<span class="eyebrow">Your path · combination lock — no skipping</span>' +
          '<h1>Twelve locks, in order.</h1>' +
          '<p class="lede">' + (ov == null
            ? 'Open them one at a time. Each must be made bulletproof before the next unlocks.'
            : 'Overall understanding so far: <strong>' + ov + '%</strong> across ' + doneCount() + ' of ' + C.length + ' concepts.') + '</p>' +
        '</div>' +
        '<div class="modules">' + rows + finalRow + '</div>' +
      '</div>'
    );
    UI.mount(node);
    node.querySelectorAll('.module[data-id]').forEach(function (b) {
      b.addEventListener('click', function () { if (!b.disabled) openModule(b.getAttribute('data-id')); });
    });
    var fb = node.querySelector('.module[data-final]');
    if (fb) fb.addEventListener('click', function () { if (!fb.disabled) renderFinal(); });
  }

  /* ---------------------- STAGE SCAFFOLD ---------------------- */
  function stageShell(module, stage, inner, review) {
    var pills;
    if (review) {
      var stageNames = ['teach', 'personalise', 'quiz', 'challenge', 'score'];
      var stageLabels = ['Teach', 'Personalise', 'Quiz', 'Challenge', 'Score'];
      pills = '<div class="stage__bar">' + stageNames.map(function (s, i) {
        var cls = 'stage__pill stage__pill--ok' + (s === stage ? ' stage__pill--on' : '');
        return '<button class="' + cls + '" data-goto="' + s + '">' + stageLabels[i] + '</button>' +
          (i < stageNames.length - 1 ? '<span class="stage__sep">·</span>' : '');
      }).join('') + '</div>';
    } else {
      pills = UI.stagePills(stage);
    }
    return '<div class="view">' +
      '<button class="btn btn--ghost" id="back-path" style="margin-bottom:20px;padding:8px 14px;font-size:.86rem">← Your path</button>' +
      pills +
      '<span class="eyebrow">Lock ' + module.n + ' · ' + UI.esc(module.title) + '</span>' +
      inner +
    '</div>';
  }

  function wireBack(node) {
    var b = node.querySelector('#back-path');
    if (b) b.addEventListener('click', renderPath);
  }

  function wireReviewPills(node, m) {
    node.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var s = btn.getAttribute('data-goto');
        if (s === 'teach')       renderTeach(m, true);
        else if (s === 'personalise') renderPersonalise(m, true);
        else if (s === 'quiz')       renderQuiz(m, true);
        else if (s === 'challenge')  renderChallenge(m, true);
        else if (s === 'score')      renderScore(m, true);
      });
    });
  }

  function openModule(id) {
    var m = C[idx(id)];
    var st = Store.moduleState(id);
    // Completed module → review mode (score first, all pills navigable)
    if (st.score != null) { renderScore(m, true); return; }
    // Won challenge but tab closed before scoring → jump to score
    if (st.challengeWon && st.score == null) { renderScore(m); return; }
    renderTeach(m);
  }

  /* ---------------------- TEACH ---------------------- */
  function renderTeach(m, review) {
    var prose = m.teach.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    var node = UI.h(stageShell(m, 'teach',
      '<h1 class="stage__title">' + UI.esc(m.title) + '</h1>' +
      '<p class="lede stage__intro">' + UI.esc(m.subtitle) + '</p>' +
      '<div class="illus">' + SVG[m.illus] + '</div>' +
      '<div class="prose">' + prose + '</div>' +
      '<div class="btn-row btn-row--end" style="margin-top:40px">' +
        '<button id="to-personalise" class="btn btn--primary btn--lg">' + (review ? 'Personalise →' : 'Make it personal →') + '</button>' +
      '</div>',
      review
    ));
    UI.mount(node); wireBack(node);
    if (review) wireReviewPills(node, m);
    node.querySelector('#to-personalise').addEventListener('click', function () { renderPersonalise(m, review); });
  }

  /* ---------------------- PERSONALISE ---------------------- */
  function renderPersonalise(m, review) {
    var saved = Store.getAnswers(m.id);
    var blocks = m.personalise.map(function (q, i) {
      return '<div class="q-block">' +
        '<div class="q-block__q" data-n="' + (i + 1) + '">' + UI.esc(q.q) + '</div>' +
        '<textarea class="field__area" data-qid="' + q.id + '" placeholder="' + UI.esc(q.placeholder) + '"' + (review ? ' readonly style="opacity:.8;cursor:default"' : '') + '>' + UI.esc(saved[q.id] || '') + '</textarea>' +
      '</div>';
    }).join('');

    var node = UI.h(stageShell(m, 'personalise',
      '<h1 class="stage__title">' + (review ? 'Your saved reflections' : 'Your own evidence') + '</h1>' +
      '<p class="lede stage__intro">' + (review
        ? 'What you wrote when you first worked through this concept. The adversary used these against you.'
        : 'Answer from your real experience, not theory. These answers are saved — and the adversary will use them against you later, so be honest.') + '</p>' +
      blocks +
      (review ? '' : '<div id="p-note" class="field__hint" style="text-align:right">Answer all three to continue.</div>') +
      '<div class="btn-row btn-row--end" style="margin-top:16px">' +
        '<button id="to-quiz" class="btn btn--primary btn--lg"' + (review ? '' : ' disabled') + '>' + (review ? 'Quiz →' : 'Test my understanding →') + '</button>' +
      '</div>',
      review
    ));
    UI.mount(node); wireBack(node);

    if (review) {
      wireReviewPills(node, m);
      node.querySelector('#to-quiz').addEventListener('click', function () { renderQuiz(m, true); });
      return;
    }

    var areas = Array.prototype.slice.call(node.querySelectorAll('textarea'));
    var btn = node.querySelector('#to-quiz');
    var note = node.querySelector('#p-note');
    function check() {
      var all = areas.every(function (a) { return a.value.trim().length > 2; });
      btn.disabled = !all;
      note.style.display = all ? 'none' : '';
    }
    areas.forEach(function (a) {
      a.addEventListener('input', function () {
        Store.setAnswer(m.id, a.getAttribute('data-qid'), a.value);
        check();
      });
    });
    check();
    btn.addEventListener('click', function () {
      areas.forEach(function (a) { Store.setAnswer(m.id, a.getAttribute('data-qid'), a.value); });
      renderQuiz(m);
    });
  }

  /* ---------------------- QUIZ ---------------------- */
  function renderQuiz(m, review) {
    var st = Store.moduleState(m.id);

    // Review mode: show stored answer + score, no re-grading
    if (review) {
      var rScore = st.quizScore != null ? st.quizScore : '—';
      var node = UI.h(stageShell(m, 'quiz',
        '<h1 class="stage__title">Say it back, in your words</h1>' +
        '<p class="lede stage__intro">Your answer and how the examiner scored it.</p>' +
        '<p class="quiz__q">' + UI.esc(m.quiz.question) + '</p>' +
        '<textarea class="field__area" readonly style="min-height:150px;opacity:.8;cursor:default">' + UI.esc(st.quizAnswer || '') + '</textarea>' +
        '<div class="feedback" style="margin-top:20px"><h4>Quiz score · ' + rScore + '%</h4></div>' +
        '<div class="btn-row btn-row--end" style="margin-top:20px">' +
          '<button id="to-challenge" class="btn btn--primary btn--lg">Challenge →</button>' +
        '</div>',
        true
      ));
      UI.mount(node); wireBack(node);
      wireReviewPills(node, m);
      node.querySelector('#to-challenge').addEventListener('click', function () { renderChallenge(m, true); });
      return;
    }

    // Live quiz
    var node = UI.h(stageShell(m, 'quiz',
      '<h1 class="stage__title">Say it back, in your words</h1>' +
      '<p class="lede stage__intro">No keywords to parrot. Explain the mechanism as if teaching it to yourself.</p>' +
      '<p class="quiz__q">' + UI.esc(m.quiz.question) + '</p>' +
      '<textarea id="quiz-a" class="field__area" placeholder="Reason it out in your own words…" style="min-height:150px"></textarea>' +
      '<div id="quiz-result"></div>' +
      '<div class="btn-row btn-row--between" id="quiz-actions" style="margin-top:20px"></div>'
    ));
    UI.mount(node); wireBack(node);
    var ta = node.querySelector('#quiz-a');
    if (st.quizAnswer) ta.value = st.quizAnswer;
    var result = node.querySelector('#quiz-result');
    var actions = node.querySelector('#quiz-actions');

    function showInitial() {
      actions.innerHTML = '<span></span><button id="quiz-submit" class="btn btn--primary btn--lg">Check my understanding</button>';
      actions.querySelector('#quiz-submit').addEventListener('click', grade);
    }

    async function grade() {
      var ans = ta.value.trim();
      if (ans.length < 10) { result.innerHTML = errorAlert({ message: 'Give it a real attempt first — a sentence or two at least.' }); return; }
      var submit = actions.querySelector('#quiz-submit');
      submit.disabled = true; submit.innerHTML = '<span class="spinner"></span> Reading your answer…';
      result.innerHTML = '';
      try {
        var r = await Claude.scoreQuiz(m, ans);
        Store.setModule(m.id, { quizAnswer: ans, quizScore: r.score });
        var pass = r.score >= 60;
        result.innerHTML =
          '<div class="feedback ' + (pass ? '' : 'feedback--weak') + '" style="margin-top:20px">' +
            '<h4>' + (pass ? 'Understanding check · ' + r.score + '%' : 'Not quite yet · ' + r.score + '%') + '</h4>' +
            '<p>' + UI.esc(r.feedback) + '</p>' +
            (r.missing ? '<p style="margin-top:10px"><strong>Worth nailing:</strong> ' + UI.esc(r.missing) + '</p>' : '') +
          '</div>';
        actions.innerHTML =
          '<button id="quiz-retry" class="btn btn--ghost">' + (pass ? 'Re-read the concept' : 'Try the answer again') + '</button>' +
          '<button id="quiz-go" class="btn btn--primary btn--lg">' + (pass ? 'Face the challenge →' : 'Face the challenge anyway →') + '</button>';
        actions.querySelector('#quiz-retry').addEventListener('click', function () { pass ? renderTeach(m) : showInitial(); });
        actions.querySelector('#quiz-go').addEventListener('click', function () { renderChallenge(m); });
      } catch (e) {
        result.innerHTML = errorAlert(e);
        showInitial();
      }
    }

    showInitial();
  }

  /* ---------------------- CHALLENGE ---------------------- */
  function renderChallenge(m, review) {

    // Review mode: replay saved transcript, no live debate
    if (review) {
      var st = Store.moduleState(m.id);
      var transcript = st.transcript || [];
      var bubbles = transcript.map(function (turn) {
        var who = turn.role === 'adversary' ? 'The other voice' : 'You';
        return '<div class="msg msg--' + (turn.role === 'adversary' ? 'them' : 'me') + '">' +
          '<span class="msg__who">' + UI.esc(who) + '</span>' +
          '<div class="msg__bubble">' + UI.esc(turn.text) + '</div>' +
        '</div>';
      }).join('');

      var node = UI.h(stageShell(m, 'challenge',
        '<h1 class="stage__title">Your debate transcript</h1>' +
        '<p class="lede stage__intro">How the adversary argued for the addiction — and how you took it apart.</p>' +
        '<div class="thread">' + (bubbles || '<p style="opacity:.5;text-align:center;padding:32px 0">No transcript saved.</p>') + '</div>' +
        '<div class="btn-row btn-row--end" style="margin-top:24px">' +
          '<button id="to-score" class="btn btn--primary btn--lg">Score →</button>' +
        '</div>',
        true
      ));
      UI.mount(node); wireBack(node);
      wireReviewPills(node, m);
      node.querySelector('#to-score').addEventListener('click', function () { renderScore(m, true); });
      return;
    }

    // Live debate
    var debate = { history: [{ role: 'adversary', text: m.challenge.opener }], won: false, userTurns: 0 };
    var node = UI.h(stageShell(m, 'challenge',
      '<h1 class="stage__title">Now defend your freedom</h1>' +
      '<div class="debate__intro">' +
        '<span class="eyebrow eyebrow--clay">The adversary speaks for the addiction</span>' +
        '<p class="debate__goal">It will argue — using the strongest, most tempting case, and your own words against you — that you should keep using. Rebut it with real reasoning until it concedes. Slogans will not save you here.</p>' +
      '</div>' +
      '<div class="thread" id="thread"></div>' +
      '<div id="ch-verdict"></div>' +
      '<div class="composer" id="composer">' +
        '<textarea id="ch-input" class="field__area" placeholder="Take it apart — in your own words…"></textarea>' +
        '<div id="ch-error"></div>' +
        '<div class="btn-row btn-row--between">' +
          '<button id="ch-giveup" class="btn btn--ghost" style="font-size:.85rem" hidden>Score me as I stand</button>' +
          '<button id="ch-send" class="btn btn--clay btn--lg">Rebut →</button>' +
        '</div>' +
      '</div>'
    ));
    UI.mount(node); wireBack(node);

    var thread = node.querySelector('#thread');
    var input = node.querySelector('#ch-input');
    var send = node.querySelector('#ch-send');
    var giveup = node.querySelector('#ch-giveup');
    var verdictBox = node.querySelector('#ch-verdict');
    var errBox = node.querySelector('#ch-error');

    function bubble(role, text) {
      var who = role === 'adversary' ? 'The other voice' : 'You';
      var b = UI.h('<div class="msg msg--' + (role === 'adversary' ? 'them' : 'me') + '">' +
        '<span class="msg__who">' + who + '</span><div class="msg__bubble">' + UI.esc(text) + '</div></div>');
      thread.appendChild(b);
      b.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
    function note(text) {
      thread.appendChild(UI.h('<div class="msg msg--note"><div class="msg__bubble">' + UI.esc(text) + '</div></div>'));
    }

    bubble('adversary', m.challenge.opener);

    function finish(won) {
      debate.won = won;
      Store.setModule(m.id, { challengeWon: won, transcript: debate.history });
      node.querySelector('#composer').hidden = true;
      verdictBox.innerHTML =
        '<div class="verdict ' + (won ? 'verdict--win' : '') + '">' +
          '<h3>' + (won ? 'You broke its grip.' : 'Round called.') + '</h3>' +
          '<p class="prose" style="margin-top:8px">' + (won
            ? 'The argument for the addiction collapsed under your reasoning. That is exactly what bulletproof looks like.'
            : 'You have wrestled with it directly — that itself weakens its hold. Let’s see where your understanding stands.') + '</p>' +
          '<div class="btn-row btn-row--end" style="margin-top:18px;justify-content:center">' +
            '<button id="to-score" class="btn btn--primary btn--lg">See my score →</button>' +
          '</div>' +
        '</div>';
      verdictBox.querySelector('#to-score').addEventListener('click', function () { renderScore(m); });
      verdictBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    async function sendRebuttal() {
      var text = input.value.trim();
      if (text.length < 8) { errBox.innerHTML = errorAlert({ message: 'Make a real rebuttal — a sentence or two.' }); return; }
      errBox.innerHTML = '';
      bubble('user', text);
      debate.history.push({ role: 'user', text: text });
      debate.userTurns++;
      input.value = '';
      send.disabled = true; input.disabled = true;
      var typing = UI.typingBubble(); thread.appendChild(typing);
      typing.scrollIntoView({ behavior: 'smooth', block: 'end' });
      try {
        var r = await Claude.adversaryReply(m, debate.history);
        typing.remove();
        bubble('adversary', r.message);
        debate.history.push({ role: 'adversary', text: r.message });
        send.disabled = false; input.disabled = false;
        if (debate.userTurns >= 2) giveup.hidden = false;
        if (r.userWon) {
          finish(true);
        } else if (debate.userTurns >= 6) {
          note('You have gone several rounds. You can keep pushing, or be scored as you stand.');
          giveup.hidden = false;
        }
        input.focus();
      } catch (e) {
        typing.remove();
        send.disabled = false; input.disabled = false;
        errBox.innerHTML = errorAlert(e);
      }
    }

    send.addEventListener('click', sendRebuttal);
    giveup.addEventListener('click', function () { finish(false); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); sendRebuttal(); }
    });
  }

  /* ---------------------- SCORE ---------------------- */
  function renderScore(m, review) {
    var st = Store.moduleState(m.id);

    // Review mode: display stored score without calling the API
    if (review && st.score != null) {
      var node = UI.h(stageShell(m, 'score',
        '<h1 class="stage__title">How deep did it land?</h1>' +
        UI.scoreRing(st.score) +
        '<p class="score__verdict">' + UI.esc(st.verdict || 'Locked in.') + '</p>' +
        '<div class="feedback"><h4>The verdict</h4><p>' + UI.esc(st.feedback || '') + '</p></div>' +
        (st.weakest ? '<div class="feedback feedback--weak"><h4>Shore this up</h4><p>' + UI.esc(st.weakest) + '</p></div>' : '') +
        '<div class="btn-row btn-row--end" style="margin-top:28px">' +
          '<button id="back-to-path" class="btn btn--primary btn--lg">← Back to path</button>' +
        '</div>',
        true
      ));
      UI.mount(node); wireBack(node);
      wireReviewPills(node, m);
      node.querySelector('#back-to-path').addEventListener('click', renderPath);
      return;
    }

    // Fresh scoring
    var node = UI.h(stageShell(m, 'score',
      '<h1 class="stage__title">How deep did it land?</h1>' +
      '<div id="score-body"><div class="center-load"><span class="spinner"></span><span>Weighing your understanding…</span></div></div>'
    ));
    UI.mount(node); wireBack(node);
    var body = node.querySelector('#score-body');

    (async function () {
      try {
        var r = await Claude.scoreModule(m, st.quizAnswer || '', st.transcript || [], st.quizScore);
        Store.setModule(m.id, { score: r.score, feedback: r.feedback, weakest: r.weakest, verdict: r.verdict });
        refreshTopbar();
        var pass = r.score >= PASS;
        var nextI = idx(m.id) + 1;
        var hasNext = nextI < C.length;
        body.innerHTML =
          UI.scoreRing(r.score) +
          '<p class="score__verdict">' + UI.esc(r.verdict || (pass ? 'Locked in.' : 'Getting there.')) + '</p>' +
          '<div class="feedback"><h4>The verdict</h4><p>' + UI.esc(r.feedback) + '</p></div>' +
          (r.weakest ? '<div class="feedback feedback--weak"><h4>Shore this up</h4><p>' + UI.esc(r.weakest) + '</p></div>' : '') +
          '<div class="btn-row btn-row--between" style="margin-top:28px">' +
            '<button id="redo" class="btn btn--ghost">Revisit this concept</button>' +
            (pass
              ? '<button id="next" class="btn btn--primary btn--lg">' + (hasNext ? 'Next lock →' : 'Finish the course →') + '</button>'
              : '<button id="next" class="btn btn--primary btn--lg">Continue anyway →</button>') +
          '</div>' +
          (pass ? '' : '<p class="field__hint" style="text-align:center;margin-top:12px">Below ' + PASS + '% — the next lock stays closed until you pass this one. Revisiting is encouraged.</p>');
        body.querySelector('#redo').addEventListener('click', function () { renderTeach(m); });
        body.querySelector('#next').addEventListener('click', function () {
          if (pass && hasNext) openModule(C[nextI].id);
          else renderPath();
        });
      } catch (e) {
        body.innerHTML = errorAlert(e) +
          '<div class="btn-row btn-row--end" style="margin-top:16px"><button id="retry-score" class="btn btn--primary">Try scoring again</button></div>';
        body.querySelector('#retry-score').addEventListener('click', function () { renderScore(m); });
      }
    })();
  }

  /* ---------------------- PDF DOCUMENT VIEW ---------------------- */
  function renderPDFView(data) {
    var date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var ov   = overallScore();

    var conceptsHtml = (data.concepts || []).map(function (c) {
      var scoreColor = c.score >= 75 ? 'var(--green-deep)' : c.score >= 50 ? 'var(--amber)' : 'var(--clay)';
      return '<div class="pdf-concept">' +
        '<div class="pdf-concept__head">' +
          '<span class="pdf-concept__lock">Lock ' + c.n + '</span>' +
          '<span class="pdf-concept__title">' + UI.esc(c.title) + '</span>' +
          '<span class="pdf-concept__score" style="color:' + scoreColor + '">' + (c.score || '') + '%</span>' +
        '</div>' +
        '<p class="pdf-concept__body">' + UI.esc(c.insight || '') + '</p>' +
      '</div>';
    }).join('');

    var node = UI.h(
      '<div class="view view--wide pdf-view">' +
        '<div class="pdf-no-print btn-row btn-row--between" style="margin-bottom:var(--s-6)">' +
          '<button id="pdf-back" class="btn btn--ghost" style="padding:8px 14px;font-size:.86rem">← Back</button>' +
          '<button id="pdf-print-top" class="btn btn--primary">Save as PDF ↓</button>' +
        '</div>' +

        '<div class="pdf-header">' +
          '<div class="illus illus--sm">' + SVG.revelation + '</div>' +
          '<span class="eyebrow">Generated ' + UI.esc(date) + '</span>' +
          '<h1>Your Personal EasyPeasy</h1>' +
          UI.scoreRing(ov) +
          '<p class="lede pdf-intro">' + UI.esc(data.intro || '') + '</p>' +
        '</div>' +

        '<div class="pdf-concepts">' + conceptsHtml + '</div>' +

        '<div class="card" style="margin:var(--s-6) 0 var(--s-5)">' +
          '<span class="eyebrow">Your Instructions</span>' +
          '<h2 style="margin:8px 0 20px">Seal It In</h2>' +
          '<ol class="instructions-list">' +
            (data.instructions || []).map(function (t) { return '<li>' + UI.esc(t) + '</li>'; }).join('') +
          '</ol>' +
        '</div>' +

        '<div class="card" style="margin-bottom:var(--s-5)">' +
          '<span class="eyebrow">Your Affirmations</span>' +
          '<h2 style="margin:8px 0 20px">Carry These</h2>' +
          '<div class="affirmations">' +
            (data.affirmations || []).map(function (t) { return '<div class="affirmation">' + UI.esc(t) + '</div>'; }).join('') +
          '</div>' +
        '</div>' +

        '<blockquote class="pullquote pdf-closing">' + UI.esc(data.closing || '') + '</blockquote>' +

        '<div class="pdf-no-print btn-row" style="margin-top:var(--s-6);justify-content:center">' +
          '<button id="pdf-print-bot" class="btn btn--primary btn--lg">Save as PDF ↓</button>' +
        '</div>' +
      '</div>'
    );

    UI.mount(node);
    node.querySelector('#pdf-back').addEventListener('click', renderFinal);
    node.querySelector('#pdf-print-top').addEventListener('click', function () { window.print(); });
    node.querySelector('#pdf-print-bot').addEventListener('click', function () { window.print(); });
  }

  /* ---------------------- FINAL DASHBOARD ---------------------- */
  function renderFinal() {
    var ov = overallScore();
    var scores = C.map(function (m) { return { m: m, s: Store.moduleState(m.id).score || 0 }; });
    var sorted = scores.slice().sort(function (a, b) { return b.s - a.s; });
    var strongest = sorted[0], weakest = sorted[sorted.length - 1];

    var instructions = [
      'Keep an open mind, and start with a feeling of elation.',
      'Ignore all advice and influence that conflicts with this method.',
      'Resist any promise of a temporary fix.',
      'Get it clear: porn provides no genuine pleasure or crutch — there is nothing to give up.',
      'Do not wait to quit. Do it now.',
      'Make the decision never to watch again — and never question it.',
      'Remember there is no such thing as just one peek.',
      'Never watch porn again — and rejoice that you are free.'
    ];
    var affirmations = [
      'I’m free from the slavery of porn.',
      'It’s easy to ignore my thoughts about porn.',
      'Bye-bye thoughts, bye-bye urges — there go my cravings.',
      'Beating this gets easier day by day, in every way.',
      'I enjoy my porn-free, strong, light and easy life.',
      'Great — I’m free, and no longer a slave.'
    ];

    var node = UI.h(
      '<div class="view view--wide">' +
        '<button class="btn btn--ghost" id="back-path" style="margin-bottom:20px;padding:8px 14px;font-size:.86rem">← Your path</button>' +
        '<div class="final__hero">' +
          '<div class="illus illus--sm">' + SVG.revelation + '</div>' +
          '<span class="eyebrow">All twelve locks open</span>' +
          '<h1>Your freedom blueprint</h1>' +
          UI.scoreRing(ov) +
          '<p class="lede">Overall understanding: <strong>' + ov + '%</strong>. The mystery now is only why it took so long to see.</p>' +
        '</div>' +
        '<div class="final__grid">' +
          '<div class="stat"><div class="stat__label">Strongest concept</div><div class="stat__value">' + UI.esc(strongest.m.title) + ' · ' + strongest.s + '%</div></div>' +
          '<div class="stat"><div class="stat__label">Worth revisiting</div><div class="stat__value">' + UI.esc(weakest.m.title) + ' · ' + weakest.s + '%</div></div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:24px">' +
          '<span class="eyebrow">The instructions</span>' +
          '<h2 style="margin:8px 0 20px">Seal it in</h2>' +
          '<ol class="instructions-list">' + instructions.map(function (t) { return '<li>' + UI.esc(t) + '</li>'; }).join('') + '</ol>' +
        '</div>' +
        '<div class="card">' +
          '<span class="eyebrow">Affirmations</span>' +
          '<h2 style="margin:8px 0 20px">Carry these</h2>' +
          '<div class="affirmations">' + affirmations.map(function (t) { return '<div class="affirmation">' + UI.esc(t) + '</div>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="card pdf-cta" style="margin-top:var(--s-6);text-align:center">' +
          '<span class="eyebrow">Personal document</span>' +
          '<h2 style="margin:var(--s-2) 0 var(--s-3)">Your Personal EasyPeasy</h2>' +
          '<p class="lede" style="font-size:1rem;margin-bottom:var(--s-5)">The method, rewritten for your specific journey — your answers, your words, your situation. One document you can keep.</p>' +
          '<div id="gen-error"></div>' +
          '<button id="gen-pdf" class="btn btn--primary btn--lg btn--block">Generate My EasyPeasy →</button>' +
        '</div>' +
        '<div class="btn-row" style="margin-top:var(--s-4);justify-content:center"><button id="back-path-2" class="btn btn--ghost">← Back to my path</button></div>' +
      '</div>'
    );
    UI.mount(node);
    node.querySelector('#back-path').addEventListener('click', renderPath);
    node.querySelector('#back-path-2').addEventListener('click', renderPath);

    var genBtn   = node.querySelector('#gen-pdf');
    var genError = node.querySelector('#gen-error');
    genBtn.addEventListener('click', async function () {
      genError.innerHTML = '';
      genBtn.disabled = true;
      genBtn.innerHTML = '<span class="spinner"></span> Writing your personal EasyPeasy…';
      try {
        var data = await Claude.generateDoc();
        renderPDFView(data);
      } catch (e) {
        genBtn.disabled = false;
        genBtn.textContent = 'Generate My EasyPeasy →';
        genError.innerHTML = errorAlert(e);
      }
    });
  }

  /* ---------------------- SETTINGS / CHROME ---------------------- */
  function wireChrome() {
    var modal = document.getElementById('settings-modal');
    var keyInput = document.getElementById('settings-key');
    function open() { keyInput.value = Store.getKey(); modal.hidden = false; }
    function close() { modal.hidden = true; }
    document.getElementById('settings-btn').addEventListener('click', open);
    document.getElementById('home-btn').addEventListener('click', function () { if (Store.hasKey()) renderPath(); else renderOnboarding(); });
    modal.querySelectorAll('[data-close-settings]').forEach(function (el) { el.addEventListener('click', close); });
    document.getElementById('settings-save').addEventListener('click', function () { Store.setKey(keyInput.value); refreshTopbar(); close(); });
    document.getElementById('settings-reset').addEventListener('click', function () {
      if (confirm('Reset all module progress and your saved reflections? Your API key stays. This cannot be undone.')) {
        Store.reset(); refreshTopbar(); close(); renderPath();
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  }

  /* ---------------------- BOOT ---------------------- */
  function boot() {
    wireChrome();
    refreshTopbar();
    if (Store.hasKey()) renderPath(); else renderOnboarding();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
