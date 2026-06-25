/* ============================================================
   benefits.js — The Benefits Panel.
   A draggable side drawer. Real talk: science, EasyPeasy quotes,
   ex-user voices. Not bullet points. The truth about freedom.
   ============================================================ */
(function () {
  'use strict';

  var BENEFITS = [
    {
      title: 'Your brain comes back to life',
      science: 'Porn hyperactivates the dopamine reward circuit — the same pathway as hard drugs. The prefrontal cortex, responsible for willpower, focus, and empathy, gets progressively suppressed. Researchers found measurably reduced gray matter volume in heavy users (Kühn & Gallinat, 2014). After quitting: receptors recover, the prefrontal cortex comes back online. You think more clearly. You feel more present. Things you stopped caring about start mattering again.',
      easypeasy: '"The big monster is belief, not chemistry. Kill the belief and the chemistry recovers on its own — faster than you think."',
      voice: '"Two weeks in, I started waking up genuinely excited about the day. I thought I was just a pessimistic person my whole life. Turns out I wasn\'t. It was the porn."',
      credit: '— r/pornfree'
    },
    {
      title: 'Sexual function with real people returns',
      science: 'Porn-induced erectile dysfunction (PIED) affects a large and growing percentage of young men — exactly the demographic that grew up with high-speed internet porn. The brain wires its arousal template to screens and endless novelty. Real partners can\'t compete with that. After quitting, the brain\'s reward circuitry resets. Most men report significant recovery within 60–90 days. The brain rewires to respond to real intimacy again.',
      easypeasy: '"Non-addicts feel genuinely relaxed and satisfied after sex. The user cannot — the little monster always lingers, dimming everything real."',
      voice: '"I was 24 and couldn\'t stay hard with my girlfriend. Saw two doctors. Nothing physically wrong. Quit porn. Eight weeks later, completely different person. I wish I\'d figured this out at 18."',
      credit: '— anonymous, r/NoFap'
    },
    {
      title: 'You get your time back — all of it',
      science: 'Dopamine loops create subjective time dilation — hours vanish without being experienced. Average reported PMO sessions run 40 minutes, but many users admit to 2–3 hours of edging. That is 10–20 hours per week. Every session is a chapter unread, a skill not built, a conversation that never happened. The time doesn\'t come back. But future time does.',
      easypeasy: '"Porn does not kill boredom — it numbs you to it and steals the hours you could have spent building a life that is not boring."',
      voice: '"I finished two books in my first month. Learned to cook. Repaired things with my brother. None of that is superhuman. I just had the time again."',
      credit: '— r/pornfree'
    },
    {
      title: 'You stop carrying the weight of hiding',
      science: 'Shame and sustained secrecy activate the same neurological stress response as physical threat. Carrying a hidden life degrades mental health over time — raising baseline anxiety, creating hypervigilance, and occupying cognitive resources just to maintain the version of yourself that other people see. The moment the secret ends, the entire stress system shuts off. The relief is immediate and physical.',
      easypeasy: '"The only thing you give up is the disease — the secrecy, the shame, the hiding. Every non-user has something you don\'t: freedom from that weight."',
      voice: '"The first thing I noticed wasn\'t confidence or energy. It was relief. Like I\'d been holding my breath for years and finally breathed out. I didn\'t even know I was doing it."',
      credit: '— u/MarcosF88'
    },
    {
      title: 'Real emotions come back online',
      science: 'Supernormal stimuli desensitize the brain\'s response to ordinary reward. Anhedonia — the inability to feel genuine pleasure from normal life — is well-documented in heavy users. Food tastes less. Music doesn\'t land. Relationships feel flat. These aren\'t personality traits. They\'re symptoms. After quitting, the brain\'s sensitivity gradually recovers. Things that used to matter start mattering again. The emotional range widens back out.',
      easypeasy: '"The void you fear is not a hole where pleasure used to be. It is the little monster dying — and on the other side is the full emotional range of life you had before the trap closed."',
      voice: '"Three months out I cried at a film for the first time in maybe five years. I wasn\'t sad. I was just actually feeling something real. I had genuinely forgotten what that was like."',
      credit: '— anonymous'
    },
    {
      title: 'Your social presence becomes real',
      science: 'Shame and secrecy suppress social confidence not through introversion but through bracing — part of your mind is always on alert. Eye contact, the ability to be fully present in conversation, and natural ease in social situations are among the earliest and most commonly reported changes after quitting. Not because of some magical confidence boost. Because the bracing stops.',
      easypeasy: '"Fear of other people\'s judgment is fear of being discovered. When there is nothing to discover, the fear dissolves."',
      voice: '"I used to look at the floor in every conversation. Eight weeks after stopping I noticed I was holding eye contact naturally — I didn\'t decide to do it, I just caught myself doing it."',
      credit: '— u/cleanstreak_91'
    },
    {
      title: 'Your drive for real things comes back',
      science: 'Dopamine is not just the pleasure chemical — it is the motivation chemical. It drives you toward goals, toward people, toward building things. Chronically depleted dopamine means chronically low ambition: brain fog, the feeling that nothing is worth starting, the inability to care. Quitting porn does not give you motivation artificially. It removes what was systematically stealing it.',
      easypeasy: '"Porn solves no problem you had before porn. Every crutch it offers is for a limp it gave you. Remove the limp and the crutch reveals itself as worthless."',
      voice: '"I got promoted at work three months after quitting. My boss said I seemed more \'present\'. I knew exactly why. I had been a ghost for two years, just going through the motions."',
      credit: '— r/pornfree'
    },
    {
      title: 'The moment of revelation',
      science: 'Neuroplasticity is real and faster than most people expect. Former users consistently describe a specific, dateable moment — usually weeks in — where they face a situation they would have relapsed over, handle it without a second thought, and suddenly realize the idea of porn never even crossed their mind. Researchers call this extinction of the conditioned response. Everyone who gets there calls it the moment they knew it was over.',
      easypeasy: '"The sky looks brighter. The last thread is cut. And the more addicted you were, the more wonderful this moment is — and it lasts a lifetime."',
      voice: '"My girlfriend broke up with me. Old me would have been on a tube site within the hour. Instead I called my best friend and we talked for two hours straight. That was my moment. I have never gone back."',
      credit: '— u/FreeAt28'
    },
    {
      title: 'Your sleep gets deep again',
      science: 'Late-night porn use floods the brain with dopamine and blue light at the exact moment it should be winding down — wrecking sleep onset and suppressing the deep, slow-wave sleep that repairs the body and consolidates memory. Users report fragmented, unrefreshing sleep. Remove the late-night sessions and sleep architecture normalizes within weeks: you fall asleep faster, sleep deeper, and wake up actually rested instead of foggy and behind before the day starts.',
      easypeasy: '"The addiction steals from both ends of the day — the hours you feed it at night, and the morning you lose recovering from it."',
      voice: '"I genuinely thought I was just a bad sleeper. Quit the 1am sessions and within two weeks I was sleeping through the night. I had no idea those two things were connected for years."',
      credit: '— r/pornfree'
    },
    {
      title: 'The background anxiety quiets',
      science: 'Each session spikes dopamine then drops it below baseline — and the crash brings anxiety, irritability, and a low hum of unease. Repeated daily, this becomes your emotional baseline: a constant background tension you assume is just "who you are." Without the crashes, the nervous system settles. Many describe it as a volume knob on their anxiety being turned down — not gone, but no longer running the show.',
      easypeasy: '"What feels like your anxious personality is often just the withdrawal between sessions. Remove the drug and meet the calmer person underneath."',
      voice: '"The constant low-grade dread I lived with my whole adult life — it just... lifted. Around week three I noticed I wasn\'t bracing for something all the time. I didn\'t even know that wasn\'t normal."',
      credit: '— u/quietmind_7'
    },
    {
      title: 'Focus and memory sharpen',
      science: 'Chronic supernormal stimulation trains the brain for constant novelty and instant reward — the exact opposite of deep focus. Concentration fractures, working memory suffers, and reading more than a few minutes feels impossible. This is hypofrontality: a dulled prefrontal cortex. As it recovers, attention span rebuilds. People report being able to read books again, hold a thought to completion, and remember conversations they\'d normally forget.',
      easypeasy: '"The trap does not just cost you time — it costs you the sharpness to use the time you have left."',
      voice: '"I could not read a page without checking my phone. Three weeks clean and I read an entire book in a weekend. My brain felt like it came back from somewhere."',
      credit: '— r/NoFap'
    },
    {
      title: 'People feel the difference in you',
      science: 'Presence is contagious. When part of your attention is no longer consumed by a hidden compulsion and the shame around it, you show up more fully — more eye contact, more listening, more ease. People can\'t articulate it but they respond to it. This isn\'t mysticism: reduced cognitive load and lower social anxiety measurably change how warm, attentive, and grounded you come across.',
      easypeasy: '"You cannot be fully present with people while a part of you is always somewhere else, planning its next escape."',
      voice: '"People started telling me I seemed \'different\' — calmer, more solid. A girl at work asked if I\'d been working out. I hadn\'t. I\'d just stopped leaking my energy into a screen every night."',
      credit: '— u/groundedagain'
    },
    {
      title: 'Self-respect rebuilds itself',
      science: 'Every secret session is a small promise broken to yourself, and self-trust is built or destroyed by exactly these private moments. Psychologists call it self-concordance: when your actions match your values, self-esteem rises naturally — no affirmations required. Each day you keep the promise, the evidence stacks up that you are someone who does what he says. That quiet self-respect changes how you carry yourself in everything else.',
      easypeasy: '"You are not giving something up. You are giving yourself back the respect the trap was quietly draining, one secret at a time."',
      voice: '"It was never really about the porn. It was about finally being able to trust my own word again. Forty days in, I look myself in the mirror differently. That\'s the part nobody warns you about — in a good way."',
      credit: '— u/keptmyword'
    },
    {
      title: 'Real intimacy beats the screen',
      science: 'Porn conditions arousal to novelty, voyeurism, and a screen — training the brain away from connection, touch, and a real person\'s presence. It flattens intimacy into performance. Once the conditioning fades, arousal re-attaches to the real thing: a partner\'s body, eye contact, genuine closeness. Couples consistently report that sex becomes more present, more emotional, and more satisfying than the endless-novelty loop ever was.',
      easypeasy: '"The supernormal stimulus does not enhance real intimacy — it competes with it, and slowly wins, until the real thing feels like the substitute."',
      voice: '"I worried real sex would feel boring after quitting. It was the opposite. Being fully there with my wife, nothing in my head pulling away — it was better than anything a screen ever gave me. By a mile."',
      credit: '— anonymous, r/pornfree'
    },
    {
      title: 'Creativity and ideas come back',
      science: 'The brain needs boredom and unstimulated downtime to wander, connect ideas, and create — the default mode network does its best work in the quiet. Porn obliterates that quiet, filling every idle moment with hyper-stimulation. Remove it and the restlessness you feel at first becomes fuel: people report ideas returning, side projects starting, the urge to make things instead of just consume them.',
      easypeasy: '"Boredom is not the enemy — it is the soil. The trap paves over it so nothing can grow."',
      voice: '"I picked up the guitar again after eight years. Then started writing. Turns out I wasn\'t \'uncreative\' — I\'d just been pouring all my restless energy down the same drain every night."',
      credit: '— u/makerreborn'
    },
    {
      title: 'You stop measuring life against a fantasy',
      science: 'Years of curated, edited, endlessly-novel content quietly rewrites your baseline for what bodies, sex, and partners "should" be — leaving real life feeling like a letdown by comparison. This warped reference point fuels dissatisfaction, unrealistic expectations, and difficulty being content with a real person. Remove the constant stream and the baseline recalibrates to reality: real attraction returns, real partners stop being measured against an impossible highlight reel, and ordinary life stops feeling dim.',
      easypeasy: '"The trap does not just take your time — it raises the price of contentment, until nothing real is ever quite enough."',
      voice: '"I didn\'t realize how much it had warped what I expected from a partner until I quit. Suddenly the woman in front of me wasn\'t competing with a thousand strangers in my head. I could actually just... want her."',
      credit: '— u/clear_eyes_22'
    }
  ];

  var MIN_W     = 320;
  var DEFAULT_W = 420;
  var panelW    = DEFAULT_W;
  var isOpen    = false;
  var dragging  = false;
  var startX    = 0;
  var startW    = 0;

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function cardsHtml() {
    return BENEFITS.map(function (b, i) {
      return (
        '<article class="benefit-card">' +
          '<span class="benefit-n">' + (i + 1) + '</span>' +
          '<h3 class="benefit-card__title">' + escHtml(b.title) + '</h3>' +

          '<div class="benefit-sect">' +
            '<span class="benefit-label">The science</span>' +
            '<p class="benefit-body">' + escHtml(b.science) + '</p>' +
          '</div>' +

          '<div class="benefit-sect benefit-sect--ep">' +
            '<span class="benefit-label">EasyPeasy says</span>' +
            '<p class="benefit-epquote">' + escHtml(b.easypeasy) + '</p>' +
          '</div>' +

          '<div class="benefit-sect benefit-sect--voice">' +
            '<span class="benefit-label">Someone who\'s been there</span>' +
            '<p class="benefit-voice">' + escHtml(b.voice) + '</p>' +
            '<span class="benefit-credit">' + escHtml(b.credit) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function initBenefits() {
    var maxW = function () { return Math.min(window.innerWidth * 0.88, 880); };

    /* ---- build DOM ---- */
    var wrap = document.createElement('div');
    wrap.id = 'benefits-wrap';
    wrap.innerHTML =
      /* trigger tab */
      '<button id="ben-tab" class="ben-tab" aria-label="Open benefits panel">' +
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>' +
        '</svg>' +
        '<span>WHY QUIT</span>' +
      '</button>' +

      /* panel */
      '<div id="ben-panel" class="ben-panel" role="complementary" aria-label="Benefits of quitting">' +
        '<div id="ben-drag" class="ben-drag" aria-hidden="true"></div>' +
        '<div class="ben-head">' +
          '<div>' +
            '<span class="eyebrow eyebrow--clay">The real reasons</span>' +
            '<h2 class="ben-head__title">Why freedom matters</h2>' +
          '</div>' +
          '<button id="ben-close" class="chat-icon-btn" aria-label="Close panel">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">' +
              '<path d="M18 6 6 18M6 6l12 12"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div class="ben-scroll">' + cardsHtml() + '</div>' +
      '</div>';

    document.body.appendChild(wrap);

    var tab   = document.getElementById('ben-tab');
    var panel = document.getElementById('ben-panel');
    var drag  = document.getElementById('ben-drag');
    var closeBtn = document.getElementById('ben-close');

    /* ---- open / close ---- */
    function open() {
      isOpen = true;
      panel.style.width = panelW + 'px';
      panel.classList.add('is-open');
      tab.setAttribute('aria-expanded', 'true');
      tab.hidden = true;
    }
    function close() {
      isOpen = false;
      panel.classList.remove('is-open');
      tab.setAttribute('aria-expanded', 'false');
      tab.hidden = false;
    }

    tab.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) close();
    });

    /* ---- drag to resize (mouse) ---- */
    drag.addEventListener('mousedown', function (e) {
      dragging = true;
      startX = e.clientX;
      startW = panelW;
      document.body.style.cursor = 'ew-resize';
      document.body.style.userSelect = 'none';
      e.preventDefault();
    });
    document.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      var delta = startX - e.clientX;
      panelW = Math.max(MIN_W, Math.min(maxW(), startW + delta));
      panel.style.width = panelW + 'px';
    });
    document.addEventListener('mouseup', function () {
      if (!dragging) return;
      dragging = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    });

    /* ---- drag to resize (touch) ---- */
    drag.addEventListener('touchstart', function (e) {
      dragging = true;
      startX = e.touches[0].clientX;
      startW = panelW;
      e.preventDefault();
    }, { passive: false });
    document.addEventListener('touchmove', function (e) {
      if (!dragging) return;
      var delta = startX - e.touches[0].clientX;
      panelW = Math.max(MIN_W, Math.min(maxW(), startW + delta));
      panel.style.width = panelW + 'px';
      e.preventDefault();
    }, { passive: false });
    document.addEventListener('touchend', function () { dragging = false; });

    /* ---- update maxW on resize ---- */
    window.addEventListener('resize', function () {
      if (panelW > maxW()) {
        panelW = maxW();
        if (isOpen) panel.style.width = panelW + 'px';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBenefits);
  } else {
    initBenefits();
  }
})();
