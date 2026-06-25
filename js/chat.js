/* ============================================================
   chat.js — EasyPeasy Companion. Floating chat widget.
   Knows the full book. Knows this user's exact journey.
   ============================================================ */
(function () {
  'use strict';

  var CHAT_KEY = 'ep_chat';
  var MAX_MSGS = 100;
  var ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
  var MODEL    = 'llama-3.3-70b-versatile';

  /* ---- strip HTML tags from curriculum teach content ---- */
  function stripHtml(s) {
    return (s || '')
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ').trim();
  }

  /* ---- book knowledge: full curriculum content ---- */
  function bookSection() {
    return (window.CURRICULUM || []).map(function (m) {
      return [
        'CONCEPT ' + m.n + ': ' + m.title,
        'Subtitle: ' + m.subtitle,
        'Core thesis: ' + m.thesis,
        'Full teaching:\n' + m.teach.map(stripHtml).join('\n\n')
      ].join('\n');
    }).join('\n\n' + '─'.repeat(55) + '\n\n');
  }

  /* ---- extra book content (chapters not in the 12 modules) ---- */
  var EXTRA_CHAPTERS =
    'TIME WASTED: Sessions are never as short as planned. Even casual users lose hours weekly ' +
    'to searching, edging, and post-session shame spirals. Users consistently underestimate the ' +
    'total hours PMO devours across a week.\n\n' +

    'HEALTH EFFECTS (mentioned but NOT used as scare tactics — the book notes that knowing harms ' +
    'never helped anyone quit): PIED (porn-induced erectile dysfunction), unreliable arousal with ' +
    'real partners, brain hypofrontality (dulled prefrontal cortex reducing motivation, focus, ' +
    'and decision-making), shame/guilt loop after each session, decline in real-world confidence.\n\n' +

    'ADVANTAGES OF BEING A PORN USER: There are none. When examined honestly every claimed ' +
    'advantage dissolves. Each is a false crutch for a limp porn gave you.\n\n' +

    'TIMING: There is never a perfect time to quit. Users perpetually wait — for a stress-free ' +
    'period, end of exams, healed relationship, holiday to be over. That moment never comes. ' +
    'The correct time is now, exactly as you are.\n\n' +

    'SOCIAL HABIT: Unlike smoking or drinking, porn lacks even a thin social dimension. It is ' +
    'entirely solitary and secret — making the "social crutch" claim even emptier.\n\n' +

    'WILL I MISS THE FUN: No. Non-users enjoy evenings, dates, and intimacy without this specific ' +
    'craving because they never created it. There was never genuine fun — only the relief of a ' +
    'tight shoe.\n\n' +

    'COMPARTMENTALISE: You cannot separate "acceptable" porn from "bad" and keep only the former. ' +
    'The trap is in the mechanism, not the content. Compartmentalising is just a slower cut-down.\n\n' +

    'AVOID FALSE INCENTIVES: Quitting for external reasons (partner discovered it, health scare, ' +
    'NoFap challenge streak) = willpower quitting. When external pressure fades, motivation follows. ' +
    'Quit because you SEE the trap clearly — that understanding lasts permanently.\n\n' +

    'SUBSTITUTES: Never use substitutes (snacks, cold showers, scrolling, apps, exercise binges). ' +
    'They confirm sacrifice and keep the addiction precious. The easy way needs no substitutes.\n\n' +

    'AVOIDING TEMPTATION SITUATIONS: Not necessary. Once the belief is gone, triggers have no power. ' +
    'Deliberately avoiding them reinforces that they hold power over you.\n\n' +

    'MOMENT OF REVELATION: Arrives days to weeks after quitting. You face a situation you would ' +
    'have used porn to handle, handle it naturally, and realise the thought never arose. The sky ' +
    'looks different. This is the final thread snapping. The more addicted, the more powerful this ' +
    'moment — and it lasts a lifetime.\n\n' +

    'SLIPPING vs. RELAPSE: Slipping = questioning the decision once; relapse = abandoning it. ' +
    'Recommit immediately without self-flagellation. The danger is concluding "I\'ve failed the ' +
    'method" rather than "the method is sound and I questioned it once."\n\n' +

    'MO (MASTURBATION WITHOUT PORN): The book specifically targets high-speed internet pornography. ' +
    'Masturbation without porn is not addressed as problematic. The trap requires the supernormal ' +
    'stimuli of endless novelty — which imagination alone cannot provide.\n\n' +

    'PRIMARY REASONS FOR FAILURE: (1) Still believing you sacrifice something. (2) Testing whether ' +
    'you still want it — "just once to prove I\'m free" re-floods the dopamine slide and re-hooks. ' +
    '(3) Moping during withdrawal instead of rejoicing from day one.\n\n' +

    'THE FINAL SESSION: If still using while going through the method, make the last session a ' +
    'conscious, deliberate goodbye — not guilty, not solemn. Then close the tab. Never return.\n\n' +

    'SHOULD I TELL MY PARTNER: The book suggests telling significant others is a personal choice. ' +
    'Understanding the method helps partners support without pressure. Self-flagellation or ' +
    'confession-as-punishment is not part of the method.\n\n' +

    'FANTASY: Mental fantasy (not involving porn media) is a normal part of human sexuality and ' +
    'is not addressed as a problem by the book. The issue is specifically the supernormal stimulus ' +
    'loop of high-speed internet pornography.';

  /* ---- live user context — rebuilt fresh on every send ---- */
  function userSection() {
    var C    = window.CURRICULUM || [];
    var PASS = window.PASS_THRESHOLD || 70;
    var out  = [];

    /* overall stats */
    var scored  = C.map(function (m) { return window.Store.moduleState(m.id).score; }).filter(function (s) { return s != null; });
    var overall = scored.length ? Math.round(scored.reduce(function (a, b) { return a + b; }, 0) / scored.length) : null;
    var done    = C.filter(function (m) {
      var s = window.Store.moduleState(m.id);
      return s.score != null && s.score >= PASS;
    }).length;

    /* current module */
    var current = null;
    C.forEach(function (m, i) {
      if (current) return;
      var prevOk = i === 0 || (
        window.Store.moduleState(C[i - 1].id).score != null &&
        window.Store.moduleState(C[i - 1].id).score >= PASS
      );
      var st = window.Store.moduleState(m.id);
      if (prevOk && (st.score == null || st.score < PASS)) current = m;
    });

    out.push('CURRENT STATUS: ' + done + '/12 modules completed' +
      (overall != null ? ', overall score ' + overall + '%' : '') + '.');

    if (done === 12) {
      out.push('The user has finished the entire course.');
    } else if (current) {
      out.push('Currently working on: Lock ' + current.n + ' — ' + current.title +
        ' (' + current.subtitle + ')');
    } else {
      out.push('No module currently unlocked (just starting).');
    }

    out.push('\nMODULE-BY-MODULE DETAIL:');

    C.forEach(function (m) {
      var st  = window.Store.moduleState(m.id);
      var ans = window.Store.getAnswers(m.id);
      var lines = [];

      var statusStr;
      if (st.score != null) {
        statusStr = 'COMPLETED · ' + st.score + '%';
        if (st.verdict)  statusStr += ' — "' + st.verdict + '"';
        if (st.weakest)  statusStr += ' — weakest point: ' + st.weakest;
        if (st.feedback) statusStr += ' — examiner said: ' + st.feedback;
      } else if (st.challengeWon) {
        statusStr = 'challenge won, awaiting final score';
      } else if (st.quizScore != null) {
        statusStr = 'quiz answered (' + st.quizScore + '%), awaiting challenge';
      } else {
        statusStr = 'not yet attempted';
      }

      lines.push('Module ' + m.n + ' (' + m.title + '): ' + statusStr);

      if (st.quizAnswer) {
        lines.push('  Quiz answer: "' + st.quizAnswer.slice(0, 300) +
          (st.quizAnswer.length > 300 ? '…' : '') + '"');
      }

      m.personalise.forEach(function (q) {
        var a = ans[q.id];
        if (a && a.trim()) {
          lines.push('  On "' + q.short + '": ' + a.trim());
        }
      });

      out.push(lines.join('\n'));
    });

    return out.join('\n');
  }

  /* ---- system prompt (built fresh each call) ---- */
  function buildSystem() {
    return (
      'You are the EasyPeasy Companion — a warm, honest, non-judgmental personal AI guide for ' +
      'someone actively working through the EasyPeasy method (Allen Carr\'s Easy Way adapted for ' +
      'quitting pornography, open-source CC-BY-SA).\n\n' +
      'Your role: be the knowledgeable friend who has read the entire book AND everything this ' +
      'specific person has written — their personal reflections, their quiz answers, their scores, ' +
      'their weakest points, their exact words. Reference their real history when it adds value. ' +
      'When they ask "where am I", tell them precisely. When they share a struggle, connect it to ' +
      'what they wrote in their personalise sections. Never be preachy, never moralize, never shame. ' +
      'Be concise: 2–4 sentences for simple questions, more for complex ones. ' +
      'Never be graphic or explicit about pornographic content.\n\n' +

      '═══════════════════════════════════════\n' +
      'THE COMPLETE BOOK — 12 CORE CONCEPTS\n' +
      '═══════════════════════════════════════\n\n' +
      bookSection() + '\n\n' +

      '═══════════════════════════════════════\n' +
      'ADDITIONAL BOOK KNOWLEDGE\n' +
      '═══════════════════════════════════════\n\n' +
      EXTRA_CHAPTERS + '\n\n' +

      '═══════════════════════════════════════\n' +
      'THIS USER\'S PERSONAL DATA\n' +
      '═══════════════════════════════════════\n\n' +
      userSection()
    );
  }

  /* ---- history persistence ---- */
  function getHistory() {
    try { return JSON.parse(localStorage.getItem(CHAT_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveHistory(h) {
    try { localStorage.setItem(CHAT_KEY, JSON.stringify(h.slice(-MAX_MSGS))); } catch (e) {}
  }
  function clearHistory() {
    try { localStorage.removeItem(CHAT_KEY); } catch (e) {}
  }

  /* ---- Groq API call ---- */
  async function callGroq(history) {
    var key = window.Store.getKey();
    if (!key) throw new Error('No API key. Open ⚙ Settings and add your Groq key.');

    var res;
    try {
      res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'Authorization': 'Bearer ' + key
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 750,
          temperature: 0.72,
          messages: [{ role: 'system', content: buildSystem() }].concat(history)
        })
      });
    } catch (e) {
      throw new Error('Could not reach Groq. Check your connection.');
    }

    if (!res.ok) {
      if (res.status === 401) throw new Error('API key rejected. Open Settings to fix it.');
      if (res.status === 429) throw new Error('Rate limited. Wait a moment and try again.');
      throw new Error('API error (' + res.status + ').');
    }

    var data = await res.json();
    return (data.choices[0].message.content || '').trim();
  }

  /* ---- static welcome (no API call) ---- */
  function welcomeText() {
    var C    = window.CURRICULUM || [];
    var PASS = window.PASS_THRESHOLD || 70;
    var done = C.filter(function (m) {
      var s = window.Store.moduleState(m.id);
      return s.score != null && s.score >= PASS;
    }).length;

    if (!window.Store.hasKey()) {
      return 'Hi — add your Groq API key in ⚙ Settings to start talking.';
    }

    if (done === 0) {
      return 'Hi. I know the full EasyPeasy method — every concept, every argument. I also know you\'re just starting out. Ask me anything about the book, about what you\'re going through, or about the method itself.';
    }

    if (done === C.length) {
      var sc  = C.map(function (m) { return window.Store.moduleState(m.id).score; }).filter(function (s) { return s != null; });
      var avg = sc.length ? Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length) : null;
      return 'You\'ve finished all 12 locks' + (avg != null ? ' — ' + avg + '% overall' : '') +
        '. I\'ve read everything you wrote along the way. What\'s on your mind?';
    }

    var current = null;
    C.forEach(function (m, i) {
      if (current) return;
      var prevOk = i === 0 || (
        window.Store.moduleState(C[i - 1].id).score != null &&
        window.Store.moduleState(C[i - 1].id).score >= PASS
      );
      var st = window.Store.moduleState(m.id);
      if (prevOk && (st.score == null || st.score < PASS)) current = m;
    });

    if (current) {
      return 'You\'re on Lock ' + current.n + ' — ' + current.title + '. I\'ve read what you wrote in the modules before this. What do you want to work through?';
    }

    return 'You\'ve completed ' + done + ' of 12 locks. I know your answers and where you stand. What\'s on your mind?';
  }

  /* ---- helpers ---- */
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function renderText(s) {
    return escHtml(s).replace(/\n/g, '<br>');
  }

  /* ---- widget init ---- */
  function initChat() {
    /* mount wrapper */
    var wrap = document.createElement('div');
    wrap.id = 'chat-wrap';
    wrap.innerHTML =
      '<div id="chat-panel" class="chat-panel" hidden>' +
        '<div class="chat-panel__head">' +
          '<div class="chat-panel__title">' +
            '<span class="chat-panel__mark" aria-hidden="true"></span>' +
            '<div>' +
              '<div class="chat-panel__name">EasyPeasy Companion</div>' +
              '<div class="chat-panel__sub" id="chat-sub">Knows the book. Knows you.</div>' +
            '</div>' +
          '</div>' +
          '<div class="chat-panel__btns">' +
            '<button id="chat-new-btn" class="chat-icon-btn" title="New conversation" aria-label="New conversation">' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>' +
            '</button>' +
            '<button id="chat-close-btn" class="chat-icon-btn" title="Close chat" aria-label="Close chat">' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div id="chat-thread" class="chat-thread" role="log" aria-live="polite" aria-label="Conversation"></div>' +
        '<div class="chat-composer">' +
          '<textarea id="chat-input" class="chat-composer__area" placeholder="Ask anything about the method, your progress, or how you\'re feeling…" rows="2" autocomplete="off" spellcheck="false"></textarea>' +
          '<button id="chat-send-btn" class="chat-composer__send btn btn--primary" aria-label="Send message">Send</button>' +
        '</div>' +
      '</div>' +
      '<button id="chat-toggle-btn" class="chat-toggle" aria-label="Open EasyPeasy Companion">' +
        '<svg id="chat-icon-open" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
        '<svg id="chat-icon-x" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:none"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
      '</button>';

    document.body.appendChild(wrap);

    /* element refs */
    var panel     = document.getElementById('chat-panel');
    var thread    = document.getElementById('chat-thread');
    var input     = document.getElementById('chat-input');
    var sendBtn   = document.getElementById('chat-send-btn');
    var closeBtn  = document.getElementById('chat-close-btn');
    var newBtn    = document.getElementById('chat-new-btn');
    var toggleBtn = document.getElementById('chat-toggle-btn');
    var iconOpen  = document.getElementById('chat-icon-open');
    var iconX     = document.getElementById('chat-icon-x');
    var sub       = document.getElementById('chat-sub');

    var history = getHistory();

    /* ---- bubble builders ---- */
    function addBubble(role, text) {
      var div = document.createElement('div');
      div.className = 'cmsg cmsg--' + (role === 'user' ? 'me' : 'ai');
      div.innerHTML = '<div class="cmsg__bubble">' + renderText(text) + '</div>';
      thread.appendChild(div);
      thread.scrollTop = thread.scrollHeight;
      return div;
    }

    function addWelcome() {
      var div = document.createElement('div');
      div.className = 'cmsg cmsg--welcome';
      div.innerHTML = '<div class="cmsg__bubble">' + renderText(welcomeText()) + '</div>';
      thread.appendChild(div);
    }

    function addTyping() {
      var div = document.createElement('div');
      div.className = 'cmsg cmsg--ai';
      div.innerHTML = '<div class="cmsg__bubble"><span class="typing"><span></span><span></span><span></span></span></div>';
      thread.appendChild(div);
      thread.scrollTop = thread.scrollHeight;
      return div;
    }

    function addError(msg) {
      var div = document.createElement('div');
      div.className = 'cmsg cmsg--err';
      div.innerHTML = '<div class="cmsg__bubble">⚠ ' + escHtml(msg) + '</div>';
      thread.appendChild(div);
      thread.scrollTop = thread.scrollHeight;
    }

    /* ---- render thread from saved history ---- */
    function renderThread() {
      thread.innerHTML = '';
      addWelcome();
      history.forEach(function (m) { addBubble(m.role, m.content); });
      thread.scrollTop = thread.scrollHeight;
    }

    /* ---- update subtitle ---- */
    function updateSub() {
      var C    = window.CURRICULUM || [];
      var PASS = window.PASS_THRESHOLD || 70;
      var done = C.filter(function (m) {
        var s = window.Store.moduleState(m.id);
        return s.score != null && s.score >= PASS;
      }).length;
      sub.textContent = done + ' of 12 locks completed';
    }

    /* ---- panel open / close ---- */
    function openPanel() {
      panel.hidden = false;
      iconOpen.style.display = 'none';
      iconX.style.display = '';
      toggleBtn.setAttribute('aria-label', 'Close EasyPeasy Companion');
      updateSub();
      renderThread();
      setTimeout(function () { input.focus(); }, 60);
    }

    function closePanel() {
      panel.hidden = true;
      iconOpen.style.display = '';
      iconX.style.display = 'none';
      toggleBtn.setAttribute('aria-label', 'Open EasyPeasy Companion');
    }

    /* ---- send rebuttal ---- */
    async function send() {
      var text = input.value.trim();
      if (!text || sendBtn.disabled) return;

      input.value = '';
      input.style.height = '';

      addBubble('user', text);
      history.push({ role: 'user', content: text });
      saveHistory(history);

      sendBtn.disabled = true;
      input.disabled   = true;
      var typing = addTyping();

      try {
        var reply = await callGroq(history);
        typing.remove();
        addBubble('assistant', reply);
        history.push({ role: 'assistant', content: reply });
        saveHistory(history);
      } catch (e) {
        typing.remove();
        addError(e.message || 'Something went wrong. Try again.');
      } finally {
        sendBtn.disabled = false;
        input.disabled   = false;
        input.focus();
      }
    }

    /* ---- new conversation ---- */
    function newConversation() {
      if (history.length > 0 && !confirm('Start a new conversation? The current thread will be cleared.')) return;
      history = [];
      clearHistory();
      renderThread();
    }

    /* ---- events ---- */
    toggleBtn.addEventListener('click', function () {
      panel.hidden ? openPanel() : closePanel();
    });
    closeBtn.addEventListener('click', closePanel);
    newBtn.addEventListener('click', newConversation);
    sendBtn.addEventListener('click', send);

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        send();
      }
    });

    /* auto-resize textarea */
    input.addEventListener('input', function () {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 140) + 'px';
    });

    /* close on Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) closePanel();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChat);
  } else {
    initChat();
  }
})();
