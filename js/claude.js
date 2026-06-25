/* ============================================================
   claude.js — talks to the Groq API directly from the browser.
   Free tier, no billing required. Uses llama-3.3-70b-versatile.
   Two roles: the Adversary (defends the addiction, adapts,
   presses weak rebuttals) and the Examiner (scores real
   understanding). Only the minimum text per turn leaves the
   machine.
   ============================================================ */
(function () {
  'use strict';

  var ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
  var MODEL = 'llama-3.3-70b-versatile';

  function ApiError(msg, kind) { this.message = msg; this.kind = kind || 'error'; }
  ApiError.prototype = Object.create(Error.prototype);

  async function callRaw(system, messages, opts) {
    opts = opts || {};
    var key = window.Store.getKey();
    if (!key) throw new ApiError('No API key set. Open Settings and add your Groq API key.', 'nokey');

    var body = {
      model: MODEL,
      max_tokens: opts.maxTokens || 900,
      temperature: opts.temperature == null ? 0.7 : opts.temperature,
      messages: [{ role: 'system', content: system }].concat(messages)
    };

    var res;
    try {
      res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'Authorization': 'Bearer ' + key
        },
        body: JSON.stringify(body)
      });
    } catch (e) {
      throw new ApiError('Could not reach the Groq API. Check your internet connection.', 'network');
    }

    if (!res.ok) {
      var errBody = null;
      try { errBody = await res.json(); } catch (e) {}
      var errMsg = errBody && errBody.error && errBody.error.message ? errBody.error.message : '';
      if (res.status === 401) throw new ApiError('Your API key was rejected. Open Settings and check it.', 'nokey');
      if (res.status === 429) throw new ApiError('Rate limited (429). Wait a moment and try again.', 'rate');
      throw new ApiError('API error (' + res.status + (errMsg ? ': ' + errMsg : '') + ')', 'error');
    }

    var data = await res.json();
    return data.choices[0].message.content;
  }

  // Pull a JSON object out of a model response, tolerating prose/fences.
  function extractJSON(text) {
    if (!text) return null;
    var t = text.replace(/```json/gi, '```').replace(/```/g, '').trim();
    var start = t.indexOf('{');
    var end = t.lastIndexOf('}');
    if (start === -1 || end === -1 || end < start) return null;
    var slice = t.slice(start, end + 1);
    try { return JSON.parse(slice); } catch (e) {
      try { return JSON.parse(slice.replace(/,\s*([}\]])/g, '$1')); } catch (e2) { return null; }
    }
  }

  var BOOK_FRAME =
    'You operate inside an educational app that helps a single user deeply internalise the book "EasyPeasy" — ' +
    'an open-source adaptation of Allen Carr\'s Easy Way method, applied to quitting pornography. ' +
    'The method\'s core claims: porn provides no genuine pleasure or crutch; it only relieves discomfort it created ' +
    '(the tight-shoe / cold-sore illusion); there is a faint physical "little monster" and a mental "big monster" of ' +
    'brainwashing; willpower/cutting-down/substitutes/"just one peek" fail; the escape is a certain, final decision made ' +
    'with relief, not deprivation; and the addictive voice ("I want it") is not the real you. ' +
    'The user is doing serious personal work. Be respectful and non-judgemental — never shaming, never graphic, never crude.';

  var Claude = {
    available: function () { return window.Store.hasKey(); },

    // ---- EXAMINER: score a quiz answer ----
    scoreQuiz: async function (module, answer) {
      var system = BOOK_FRAME + '\n\nYou are a fair but rigorous EXAMINER. You score whether the user truly UNDERSTANDS a ' +
        'concept — can they restate the mechanism in their own words and reasoning — NOT whether they parroted keywords. ' +
        'Reward genuine comprehension; penalise vague agreement, buzzword-dropping, or missing the core mechanism. ' +
        'Respond ONLY with a JSON object: {"score": <0-100 integer>, "feedback": "<2-3 sentences, warm and specific>", ' +
        '"missing": "<the single most important point they missed, or empty string if none>"}.';
      var user =
        'CONCEPT: ' + module.title + '\nTHESIS: ' + module.thesis +
        '\n\nQUESTION ASKED:\n' + module.quiz.question +
        '\n\nKEY POINTS A STRONG ANSWER COVERS:\n- ' + module.quiz.keyPoints.join('\n- ') +
        '\n\nTHE USER\'S ANSWER:\n"' + (answer || '').trim() + '"\n\nScore their real understanding now.';
      var text = await callRaw(system, [{ role: 'user', content: user }], { maxTokens: 500, temperature: 0.3 });
      var j = extractJSON(text);
      if (!j || typeof j.score !== 'number') throw new ApiError('Could not read the examiner response. Try again.', 'parse');
      j.score = Math.max(0, Math.min(100, Math.round(j.score)));
      return j;
    },

    // ---- ADVERSARY: one debate turn ----
    // history: [{ role:'adversary'|'user', text }]
    adversaryReply: async function (module, history) {
      var digest = window.Store.answersDigest();
      var system = BOOK_FRAME + '\n\nYou are the ADVERSARY (a "devil\'s advocate"). Your job is to genuinely DEFEND continuing ' +
        'to use porn, on THIS concept, using the strongest, most realistic, most tempting rationalisations a real addicted mind ' +
        'uses — NOT a weak strawman. Argue like the user\'s own cleverest justifications talking back. ' +
        '\n\nSTANCE FOR THIS ROUND: ' + module.challenge.stance +
        '\n\nRULES:\n' +
        '- Stay in character as the advocate FOR the addiction. Never break role to agree, UNLESS the user has genuinely defeated the argument.\n' +
        '- Press on the WEAKEST part of the user\'s last rebuttal. If they were vague, hand-wavy, or just asserted the book\'s slogans without reasoning, exploit that.\n' +
        '- Use the user\'s OWN words against them when relevant (their saved reflections are below).\n' +
        '- A rebuttal only counts as winning if it genuinely dismantles your point with real reasoning the user clearly understands — not by quoting a slogan.\n' +
        '- Keep each reply to 2-4 sentences, sharp and human. Never graphic, crude, or shaming.\n' +
        '- This is a training exercise to make the user\'s understanding bulletproof; losing (conceding) when truly beaten IS the goal.\n' +
        '\nUSER\'S OWN REFLECTIONS (use as ammunition where apt):\n' + (digest || '(none recorded yet)') +
        '\n\nRespond ONLY with JSON: {"message":"<your in-character reply>", "userWon": <true|false>, ' +
        '"critique":"<if userWon is false: one short note on exactly what was weak in their rebuttal; if true: a one-line acknowledgement of what beat you>"}.';

      var messages = [];
      if (!history.length) {
        messages.push({ role: 'user', content: 'Open the challenge with your strongest opening argument now.' });
      } else {
        history.forEach(function (m) {
          messages.push({ role: m.role === 'adversary' ? 'assistant' : 'user', content: m.text });
        });
        if (messages[messages.length - 1].role !== 'user') {
          messages.push({ role: 'user', content: '(continue)' });
        }
      }

      var text = await callRaw(system, messages, { maxTokens: 600, temperature: 0.85 });
      var j = extractJSON(text);
      if (!j || typeof j.message !== 'string') {
        return { message: (text || 'Make your case.').trim(), userWon: false, critique: '' };
      }
      j.userWon = !!j.userWon;
      return j;
    },

    // ---- EXAMINER: final module score (quiz + debate) ----
    scoreModule: async function (module, quizAnswer, transcript, quizScore) {
      var system = BOOK_FRAME + '\n\nYou are the EXAMINER giving a final comprehension verdict for one concept, based on the ' +
        'user\'s quiz answer AND how they handled an adversarial debate defending the addiction. Judge DEPTH of understanding and ' +
        'how robustly they can hold the line under pressure — not eloquence or keyword-matching. Be realistic and honest: a high ' +
        'score must be earned. Respond ONLY with JSON: {"score": <0-100 integer>, "verdict":"<one vivid sentence, e.g. \'Bulletproof.\' ' +
        'or \'Solid, with one soft spot.\'>", "feedback":"<2-3 sentences of specific, encouraging, honest assessment>", ' +
        '"weakest":"<the single concept/point they should shore up most, in one short phrase>"}.';
      var debateText = transcript.map(function (m) {
        return (m.role === 'adversary' ? 'ADVOCATE-FOR-PORN: ' : 'USER: ') + m.text;
      }).join('\n');
      var user =
        'CONCEPT: ' + module.title + '\nTHESIS: ' + module.thesis +
        '\n\nQUIZ QUESTION:\n' + module.quiz.question +
        '\nUSER QUIZ ANSWER:\n"' + (quizAnswer || '').trim() + '"\n(automated quiz sub-score: ' + (quizScore == null ? 'n/a' : quizScore) + '/100)' +
        '\n\nADVERSARIAL DEBATE TRANSCRIPT:\n' + (debateText || '(no debate recorded)') +
        '\n\nGive the final comprehension verdict for this concept now.';
      var text = await callRaw(system, [{ role: 'user', content: user }], { maxTokens: 600, temperature: 0.35 });
      var j = extractJSON(text);
      if (!j || typeof j.score !== 'number') throw new ApiError('Could not read the scoring response. Try again.', 'parse');
      j.score = Math.max(0, Math.min(100, Math.round(j.score)));
      return j;
    },

    // ---- GENERATOR: personalized EasyPeasy document ----
    generateDoc: async function () {
      var C     = window.CURRICULUM;
      var Store = window.Store;

      // Build complete user journey string
      var sc  = C.map(function (m) { return Store.moduleState(m.id).score; }).filter(function (s) { return s != null; });
      var avg = Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length);
      var lines = ['USER OVERALL SCORE: ' + avg + '%\n'];

      C.forEach(function (m) {
        var st  = Store.moduleState(m.id);
        var ans = Store.getAnswers(m.id);
        lines.push('MODULE ' + m.n + ': ' + m.title + ' — score: ' + (st.score || '?') + '%');
        if (st.verdict)    lines.push('  Verdict: "' + st.verdict + '"');
        if (st.feedback)   lines.push('  Examiner: ' + st.feedback);
        if (st.weakest)    lines.push('  Weakest: ' + st.weakest);
        if (st.quizAnswer) lines.push('  Quiz answer: "' + st.quizAnswer.slice(0, 280) + (st.quizAnswer.length > 280 ? '…' : '') + '"');
        m.personalise.forEach(function (q) {
          var a = ans[q.id];
          if (a && a.trim()) lines.push('  On "' + q.short + '": ' + a.trim());
        });
      });

      var system = BOOK_FRAME + '\n\n' +
        'You are writing a PERSONALIZED EASYPEASY DOCUMENT for this specific user who has just ' +
        'completed all 12 modules. You have their exact answers, scores, examiner verdicts, and ' +
        'weakest points below. Write the method back to them as if the book were written for ' +
        'their life specifically — referencing their own words as evidence where powerful. ' +
        'Tone: warm, direct, honest. Address them as "you". Be specific, never generic.\n\n' +
        'Respond ONLY with valid JSON in this exact shape (no markdown fences, no extra text):\n' +
        '{\n' +
        '  "intro": "<2-3 sentences acknowledging their specific journey and what they have proven>",\n' +
        '  "concepts": [\n' +
        '    { "n": 1, "title": "The Sinister Trap", "insight": "<2-3 sentences of their personalized understanding, referencing their own answers where powerful. Direct, specific to them.>", "score": 82 },\n' +
        '    ... all 12 in order\n' +
        '  ],\n' +
        '  "instructions": ["<personalized instruction, in their voice>", ... 7-8 items],\n' +
        '  "affirmations": ["<personalized affirmation, first person, in their language>", ... 5-6 items],\n' +
        '  "closing": "<One powerful paragraph: their personal declaration of freedom, speaking directly to them, referencing their journey.>"\n' +
        '}';

      var text = await callRaw(system, [{ role: 'user', content: lines.join('\n') }], { maxTokens: 2800, temperature: 0.72 });
      var j = extractJSON(text);
      if (!j || !Array.isArray(j.concepts) || j.concepts.length === 0) {
        throw new ApiError('Could not generate your document. Try again.', 'parse');
      }
      return j;
    },

    // ---- Tiny call to validate a key works ----
    testKey: async function () {
      await callRaw('You are a helpful assistant.', [{ role: 'user', content: 'Reply with the single word: ok' }], { maxTokens: 8, temperature: 0 });
      return true;
    }
  };

  window.Claude = Claude;
  window.ApiError = ApiError;
})();
