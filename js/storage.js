/* ============================================================
   storage.js — everything persists locally, on this machine only.
   ============================================================ */
(function () {
  'use strict';

  var KEYS = {
    api:      'ep_api_key',
    progress: 'ep_progress',   // { moduleId: { status, score, quizScore, challengeWon, weakest, feedback } }
    answers:  'ep_answers'     // { moduleId: { questionId: text } }
  };

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var Store = {
    // ---- API key ----
    getKey: function () { try { return localStorage.getItem(KEYS.api) || ''; } catch (e) { return ''; } },
    setKey: function (k) { try { localStorage.setItem(KEYS.api, (k || '').trim()); } catch (e) {} },
    hasKey: function () { return !!Store.getKey(); },

    // ---- Progress ----
    allProgress: function () { return read(KEYS.progress, {}); },
    moduleState: function (id) {
      var p = Store.allProgress();
      return p[id] || { status: 'locked', score: null, quizScore: null, challengeWon: false, weakest: '', feedback: '' };
    },
    setModule: function (id, patch) {
      var p = Store.allProgress();
      p[id] = Object.assign(Store.moduleState(id), patch);
      write(KEYS.progress, p);
      return p[id];
    },

    // ---- Personalise answers ----
    getAnswers: function (id) { var a = read(KEYS.answers, {}); return a[id] || {}; },
    setAnswer: function (id, qid, text) {
      var a = read(KEYS.answers, {});
      a[id] = a[id] || {};
      a[id][qid] = text;
      write(KEYS.answers, a);
    },
    allAnswers: function () { return read(KEYS.answers, {}); },

    // Build a readable digest of the user's own words for the adversary to weaponise.
    answersDigest: function () {
      var all = read(KEYS.answers, {});
      var out = [];
      (window.CURRICULUM || []).forEach(function (m) {
        var ans = all[m.id];
        if (!ans) return;
        (m.personalise || []).forEach(function (q) {
          if (ans[q.id] && ans[q.id].trim()) {
            out.push('- On "' + q.short + '": ' + ans[q.id].trim());
          }
        });
      });
      return out.join('\n');
    },

    reset: function () {
      try {
        localStorage.removeItem(KEYS.progress);
        localStorage.removeItem(KEYS.answers);
      } catch (e) {}
    }
  };

  window.Store = Store;
})();
