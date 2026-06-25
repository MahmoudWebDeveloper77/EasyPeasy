/* ============================================================
   ui.js — small DOM + rendering helpers shared by app.js
   ============================================================ */
(function () {
  'use strict';

  function h(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function mount(node) {
    var app = document.getElementById('app');
    app.innerHTML = '';
    app.appendChild(node);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Animated SVG progress ring for scores.
  function scoreRing(pct) {
    pct = Math.max(0, Math.min(100, pct));
    var r = 80, c = 2 * Math.PI * r;
    var offset = c * (1 - pct / 100);
    var color = pct >= 75 ? 'var(--green)' : pct >= 50 ? 'var(--amber)' : 'var(--clay)';
    return '<svg class="score__ring" viewBox="0 0 200 200" role="img" aria-label="' + pct + ' percent">' +
      '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="var(--paper-sunk)" stroke-width="14"/>' +
      '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="14" ' +
      'stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + c.toFixed(1) + '" ' +
      'transform="rotate(-90 100 100)" style="transition: stroke-dashoffset 1.1s cubic-bezier(.22,.61,.36,1)">' +
      '<animate attributeName="stroke-dashoffset" from="' + c.toFixed(1) + '" to="' + offset.toFixed(1) + '" dur="1.1s" fill="freeze" calcMode="spline" keySplines="0.22 0.61 0.36 1" keyTimes="0;1"/>' +
      '</circle>' +
      '<text class="score__pct" x="100" y="104" text-anchor="middle">' + pct + '</text>' +
      '<text class="score__pct-label" x="100" y="130" text-anchor="middle">PERCENT</text>' +
      '</svg>';
  }

  // Stage progress pills.
  function stagePills(active) {
    var stages = ['Teach', 'Personalise', 'Quiz', 'Challenge', 'Score'];
    var idx = stages.map(function (s) { return s.toLowerCase(); }).indexOf(active);
    return '<div class="stage__bar">' + stages.map(function (s, i) {
      var cls = 'stage__pill';
      if (i < idx) cls += ' stage__pill--ok';
      else if (i === idx) cls += ' stage__pill--on';
      var tick = i < idx ? (window.SVG.check + ' ') : '';
      return '<span class="' + cls + '">' + tick + esc(s) + '</span>' + (i < stages.length - 1 ? '<span class="stage__sep">·</span>' : '');
    }).join('') + '</div>';
  }

  // typing indicator bubble
  function typingBubble() {
    return h('<div class="msg msg--them"><span class="msg__who">The other voice</span>' +
      '<div class="msg__bubble"><span class="typing"><span></span><span></span><span></span></span></div></div>');
  }

  window.UI = { h: h, esc: esc, mount: mount, scoreRing: scoreRing, stagePills: stagePills, typingBubble: typingBubble };
})();
