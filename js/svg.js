/* ============================================================
   svg.js — hand-built illustrations. Calm geometric line-art.
   Colours pull from CSS variables so they stay on-palette.
   ============================================================ */
(function () {
  'use strict';

  var G = 'var(--green)', GD = 'var(--green-deep)', C = 'var(--clay)',
      CD = 'var(--clay-deep)', INK = 'var(--ink)', SOFT = 'var(--ink-soft)',
      LINE = 'var(--line-strong)', AMBER = 'var(--amber)', GOLD = 'var(--gold)',
      PAPER = 'var(--paper-raised)';

  function wrap(inner, vb) {
    return '<svg viewBox="' + (vb || '0 0 240 200') + '" xmlns="http://www.w3.org/2000/svg" role="img" fill="none">' + inner + '</svg>';
  }

  var SVG = {
    // The trap: a padlock made of a person's silhouette
    trap: wrap(
      '<rect x="60" y="92" width="120" height="92" rx="16" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M86 92V72a34 34 0 0 1 68 0v20" stroke="' + CD + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="120" cy="128" r="13" fill="' + C + '"/>' +
      '<rect x="116" y="138" width="8" height="26" rx="4" fill="' + C + '"/>' +
      '<circle cx="120" cy="128" r="13" stroke="' + CD + '" stroke-width="2"/>',
      '0 0 240 200'),

    // Two monsters: a tiny ember vs a looming shadow
    monsters: wrap(
      '<g><circle cx="70" cy="138" r="20" fill="' + G + '"/><circle cx="64" cy="134" r="3" fill="' + PAPER + '"/><circle cx="78" cy="134" r="3" fill="' + PAPER + '"/>' +
      '<text x="70" y="178" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="' + GD + '">LITTLE</text></g>' +
      '<g><path d="M150 150c-26 0-44-18-44-46 0-30 22-52 50-52s44 20 44 46c0 34-22 52-50 52z" fill="' + CD + '" opacity=".9"/>' +
      '<circle cx="138" cy="78" r="5" fill="' + PAPER + '"/><circle cx="164" cy="78" r="5" fill="' + PAPER + '"/>' +
      '<path d="M134 100c8 8 22 8 30 0" stroke="' + PAPER + '" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="158" y="178" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="' + CD + '">BIG</text></g>',
      '0 0 240 200'),

    // Tight shoe — the illusion of pleasure being only the relief of self-made pain
    shoe: wrap(
      '<path d="M40 132c0-10 6-16 18-16 18 0 26 10 50 10 26 0 40-2 78 14 10 4 14 10 14 18 0 6-4 10-12 10H52c-8 0-12-6-12-14z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M58 118c6-14 4-30 18-40" stroke="' + C + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M120 150l60 0M120 162l54 0" stroke="' + LINE + '" stroke-width="2" stroke-linecap="round"/>' +
      '<g stroke="' + CD + '" stroke-width="2.5" stroke-linecap="round"><path d="M86 96l-8-8M98 92l-4-10M110 92l2-10"/></g>',
      '0 0 240 200'),

    // The cold-sore ointment / the void — a tube and a vanishing spot
    sore: wrap(
      '<rect x="48" y="120" width="78" height="34" rx="8" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="120" y="128" width="16" height="18" rx="3" fill="' + SOFT + '"/>' +
      '<path d="M136 137h22" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="176" cy="86" r="26" fill="' + C + '" opacity=".18"/>' +
      '<circle cx="176" cy="86" r="16" fill="' + C + '" opacity=".4"/>' +
      '<circle cx="176" cy="86" r="7" fill="' + C + '"/>' +
      '<path d="M158 150c10-2 16-2 26 2" stroke="' + GD + '" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 6"/>',
      '0 0 240 200'),

    // The red line — escalation crossing a threshold
    redline: wrap(
      '<path d="M20 150 C 60 150, 70 110, 110 110 S 160 70, 220 60" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="20" y1="96" x2="220" y2="96" stroke="' + C + '" stroke-width="2.5" stroke-dasharray="7 7"/>' +
      '<text x="24" y="88" font-family="Manrope,sans-serif" font-size="10" font-weight="700" fill="' + CD + '">RED LINE</text>' +
      '<circle cx="110" cy="110" r="6" fill="' + G + '"/>' +
      '<circle cx="190" cy="66" r="6" fill="' + C + '"/>',
      '0 0 240 180'),

    // Willpower tug of war
    willpower: wrap(
      '<line x1="30" y1="100" x2="210" y2="100" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M30 100c14-2 22-10 22-10M30 100c14 2 22 10 22 10" stroke="' + G + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M210 100c-14-2-22-10-22-10M210 100c-14 2-22 10-22 10" stroke="' + C + '" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="112" y="80" width="16" height="40" rx="4" fill="' + AMBER + '"/>' +
      '<text x="56" y="140" font-family="Manrope" font-size="11" font-weight="700" fill="' + GD + '">YOU</text>' +
      '<text x="150" y="140" font-family="Manrope" font-size="11" font-weight="700" fill="' + CD + '">URGE</text>',
      '0 0 240 170'),

    // The beautiful void — calm circle, nothing to fear
    voidArt: wrap(
      '<circle cx="120" cy="100" r="62" fill="' + G + '" opacity=".10"/>' +
      '<circle cx="120" cy="100" r="42" fill="' + G + '" opacity=".14"/>' +
      '<circle cx="120" cy="100" r="42" stroke="' + G + '" stroke-width="2.5" stroke-dasharray="3 8"/>' +
      '<path d="M104 100l11 11 22-24" stroke="' + GD + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
      '0 0 240 200'),

    // Two-brain AVRT model
    avrt: wrap(
      '<path d="M120 40c34 0 58 24 58 58 0 30-20 52-44 58-4 1-6-2-6-6V46c0-4 2-6 6-6h-14z" fill="' + G + '" opacity=".18" stroke="' + GD + '" stroke-width="2.5"/>' +
      '<path d="M120 40c-34 0-58 24-58 58 0 30 20 52 44 58 4 1 6-2 6-6V46c0-4-2-6-6-6h14z" fill="' + C + '" opacity=".18" stroke="' + CD + '" stroke-width="2.5"/>' +
      '<text x="86" y="104" text-anchor="middle" font-family="Manrope" font-size="11" font-weight="800" fill="' + CD + '">BEAST</text>' +
      '<text x="156" y="104" text-anchor="middle" font-family="Manrope" font-size="11" font-weight="800" fill="' + GD + '">YOU</text>',
      '0 0 240 200'),

    // Key / freedom — the lock opening
    key: wrap(
      '<circle cx="92" cy="100" r="30" fill="none" stroke="' + G + '" stroke-width="6"/>' +
      '<circle cx="92" cy="100" r="11" fill="' + PAPER + '" stroke="' + GD + '" stroke-width="4"/>' +
      '<path d="M122 100h66M170 100v22M150 100v16" stroke="' + G + '" stroke-width="6" stroke-linecap="round"/>',
      '0 0 240 200'),

    // Sun rising — moment of revelation
    revelation: wrap(
      '<line x1="40" y1="150" x2="200" y2="150" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="120" cy="150" r="34" fill="' + GOLD + '" opacity=".25"/>' +
      '<path d="M86 150a34 34 0 0 1 68 0z" fill="' + GOLD + '"/>' +
      '<g stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round"><path d="M120 96v-18M84 110l-12-12M156 110l12-12M64 138H48M192 138h-16"/></g>',
      '0 0 240 190'),

    // Brain rewiring / brainwashing
    brain: wrap(
      '<path d="M120 56c-22 0-38 14-38 34 0 6 2 12 6 16-4 6-4 16 4 22 4 18 22 26 40 22 14-2 24-12 26-26 8-6 10-18 4-26 2-18-14-36-42-36z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M120 70v74M104 90c12 4 12 14 0 18M140 110c-12 2-14 14-2 20" stroke="' + C + '" stroke-width="2.5" stroke-linecap="round"/>',
      '0 0 240 200'),

    // Small lock glyph for locked modules
    lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  window.SVG = SVG;
})();
