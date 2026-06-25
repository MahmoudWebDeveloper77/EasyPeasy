/* ============================================================
   curriculum.js — the 12 modules, sourced faithfully from the
   EasyPeasy book. Each module flows: TEACH → PERSONALISE → QUIZ
   → CHALLENGE → SCORE. Order matters (combination lock).
   ============================================================ */
(function () {
  'use strict';

  var CURRICULUM = [
    {
      id: 'trap', n: 1, illus: 'trap',
      title: 'The Sinister Trap',
      subtitle: 'You did not choose this. The trap is built to hold you for life.',
      thesis: 'Porn is a subtle, deliberate trap you were lured into; nobody chooses addiction, and the only thing keeping you in is FEAR — fear of a misery that porn causes, not cures.',
      teach: [
        'You no more <em>chose</em> to become a porn addict than an alcoholic chose alcoholism. Yes, you chose to open the laptop the first time — out of curiosity, like a first trip to the cinema. But you never made a <span class="accent">positive decision</span> to need it for the rest of your life, to feel insecure or panicked without it.',
        'Ask yourself honestly: at what stage did you decide you <em>needed</em> porn? That you must have it to sleep, to handle stress, to get through an evening? You never did. Like every user, you were lured into the most subtle trap nature and man ever combined to build — and like all traps, it is designed to keep you in.',
        'The single thing that keeps you trapped is <span class="warn">FEAR</span>: the belief that life without it means misery, deprivation and an endless unsatisfied craving. Here is the twist the trap depends on — that apprehension and panic is not <em>relieved</em> by porn. It is <em>caused</em> by it.',
        'You have nothing to lose. If at the end you still want to use, nothing stops you. But understand the trap first, because you cannot escape a cage you cannot see.'
      ],
      personalise: [
        { id: 'first', short: 'first time vs. expectation', q: 'Think back to the very first time you saw porn. Did you decide, then, that you would return to it for the rest of your life?', placeholder: 'What were you actually expecting that first time?' },
        { id: 'decision', short: 'the moment you "decided" to need it', q: 'Can you name the moment you positively decided you NEEDED porn — to sleep, to cope, to function? Or did that need just appear?', placeholder: "Be honest — was there ever a decision?" },
        { id: 'fear', short: 'what you fear about stopping', q: 'When you imagine never using again, what exactly are you afraid of losing or suffering?', placeholder: 'Name the fear underneath it.' }
      ],
      quiz: {
        question: 'In your own words: why does the book say you are in a "trap" rather than just a bad habit you choose — and what single thing keeps you in it?',
        keyPoints: [
          'You never made a positive decision to become addicted / to need it for life',
          'It is a deliberate trap designed to hold you, like other drug addictions',
          'FEAR is what keeps you in — fear of deprivation/misery without it',
          'The panic and discomfort is CAUSED by porn, not relieved by it (reverse logic)'
        ]
      },
      challenge: {
        stance: 'Argue that the user is overcomplicating things — porn is just a free personal choice they make as an adult, not a "trap", and they could stop any time they genuinely wanted to. Press the idea that calling it a trap is just removing personal responsibility.',
        opener: "Come on — \"trap\"? Nobody forced you. You’re an adult who clicks a button because you want to. Calling it a sinister trap is just a comfortable way to dodge responsibility for a choice you keep freely making. If you really wanted to stop, you would. Isn’t it more honest to admit you simply choose this?"
      }
    },

    {
      id: 'monsters', n: 2, illus: 'monsters',
      title: 'The Little Monster & The Big Monster',
      subtitle: 'A tiny physical itch — and the mind that screams it into a crisis.',
      thesis: 'Two monsters keep the trap shut: the little monster (a faint physical withdrawal, like hunger for a poison) and the big monster (the mind’s brainwashing that magnifies that faint signal into a desperate need). The little one is weak and starves fast; the big one is the real jailer.',
      teach: [
        'Withdrawal from porn is so subtle most users live and die never knowing they were drug addicts. There is no physical pain — just an <em>empty, restless feeling of something missing</em>. Prolonged, it becomes nervousness, insecurity, low confidence, irritability. It is like hunger — but hunger for a poison. That is the <span class="warn">little monster</span>.',
        'Within seconds of a session, dopamine floods in and the craving stops, so you get a feeling of fulfilment sliding down the water slide. But the relief is the <em>ending of an aggravation the previous session created</em> — like a neighbour’s alarm that has rung all day suddenly going quiet. That is not peace. It is the end of a noise you did not have to start.',
        'The little monster is easy to starve — cut its oxygen and it dies in days. The real jailer is the <span class="warn">big monster</span>: the brainwashing in your mind that takes that faint itch and screams "I NEED this, I can’t cope, just once." The big monster lives on belief, not chemistry.',
        'Kill the big monster — the belief — and the little one is a triviality. That is the entire strategy.'
      ],
      personalise: [
        { id: 'signal', short: 'what the physical urge actually feels like', q: 'Strip away the story. When the urge hits, what is the actual PHYSICAL sensation — before your mind says anything about it?', placeholder: 'Describe just the body signal, not the thoughts.' },
        { id: 'voice', short: 'what the mind says to escalate it', q: 'Now the mind. What does the voice in your head actually say to turn that small signal into "I have to"?', placeholder: 'Quote the inner script as closely as you can.' },
        { id: 'ignore', short: 'what happens when ignored', q: 'On occasions you did NOT act on the urge — what happened to it? Did it grow forever, or fade?', placeholder: 'What did the urge actually do over the next hour?' }
      ],
      quiz: {
        question: 'Explain the difference between the little monster and the big monster in your own words — and say which one is the real reason quitting feels hard, and why.',
        keyPoints: [
          'Little monster = faint physical withdrawal, an empty restless feeling, no real pain',
          'Big monster = the mental brainwashing / belief that magnifies the itch into a need',
          'The big monster is the real jailer; the little monster starves quickly on its own',
          'Relief is just ending discomfort the previous session created (the silenced alarm)'
        ]
      },
      challenge: {
        stance: 'Argue that the craving is obviously physical and powerful — a real biological drive, not some "belief". Insist that you cannot just think your way out of a dopamine-wired urge, so the "big monster is only belief" idea is naive pseudo-psychology.',
        opener: "Let’s be real — this is biology, not a belief. Dopamine, wiring, a physical drive millions of years old. You can’t \"decide\" your way out of a hardwired craving any more than you can decide not to feel hungry. So this neat little ‘the big monster is just in your head’ story is naive. The urge is physical and it’s strong. How do you argue with chemistry?"
      }
    },

    {
      id: 'shoe', n: 3, illus: 'shoe',
      title: 'Pleasure, or a Crutch?',
      subtitle: 'The tight shoe you wear only for the relief of taking it off.',
      thesis: 'Porn gives no genuine pleasure or support. It only partially relieves the discomfort it created — like wearing tight shoes for the pleasure of removing them. The urge appeared AFTER you started, never before.',
      teach: [
        'The whole reason quitting feels hard is one belief: that you are giving up a genuine pleasure or crutch. You are not. You are giving up <span class="warn">absolutely nothing</span>.',
        'The porn trap is like wearing tight shoes all day just to feel the relief of taking them off. The "pleasure" is real — but it is only the ending of a discomfort you manufactured. A non-user feels relaxed after a date with no sex; the user cannot relax until the little monster is fed. <span class="accent">How can porn satisfy you, unless it first made you dissatisfied?</span>',
        'It works <em>back to front</em>, and that is why it fools everyone. The empty feeling comes when you are NOT using. The moment you start, you feel relief — so porn gets the credit, when porn is the cause. The heroin does not relieve the panic; it creates it. Non-addicts never feel it at all.',
        'Compare it to eating, its evil twin. Food genuinely tastes good, energises you, and truly relieves a hunger it did not create. Porn dims your mojo, sabotages your happiness receptors, and the first session <em>starts</em> a craving that every later session only deepens. They look alike. They are exact opposites.'
      ],
      personalise: [
        { id: 'after', short: 'how you actually feel afterward', q: 'In the minutes after finishing — not the few seconds of relief, but after — how do you actually feel? Better than a non-user would, or worse?', placeholder: 'Describe the real after-state, honestly.' },
        { id: 'before', short: 'whether the urge existed before porn', q: 'Before porn was ever part of your life — did you walk around with this specific craving? Or did it only exist once you started?', placeholder: 'When did this exact urge first appear?' },
        { id: 'relief', short: 'relief vs. genuine pleasure', q: 'Is what you get "pleasure", or is it relief from a discomfort that was not there an hour before you thought about porn? Make the case to yourself.', placeholder: 'Pleasure, or just removing the tight shoe?' }
      ],
      quiz: {
        question: 'Explain the tight-shoe illusion in your own words. Why is porn’s "pleasure" actually just relief — and what proves the urge is caused by porn rather than relieved by it?',
        keyPoints: [
          'The relief is only the ending of a discomfort porn itself created',
          'Non-users never feel this craving — proof it is caused, not relieved',
          'It works "back to front": empty feeling when NOT using, relief when you start',
          'Unlike eating, porn creates the very need it appears to satisfy'
        ]
      },
      challenge: {
        stance: 'Argue that pleasure is pleasure — it does not matter philosophically whether it is "relief" or "genuine"; it feels good, and feeling good is a legitimate reason to do something. Push the idea that the tight-shoe distinction is wordplay that changes nothing about lived experience.',
        opener: "Okay, but this is just wordplay. ‘Relief’ versus ‘pleasure’ — who cares what you label it? It feels good. That’s not an illusion, that’s a fact of my actual experience. Coffee is ‘relieving’ a craving too, and I’m allowed to enjoy it. So why does relabelling the good feeling as ‘just relief’ change anything real?"
      }
    },

    {
      id: 'redline', n: 4, illus: 'redline',
      title: 'Crossing the Red Line',
      subtitle: 'Why it always escalates — and why "I only watch the soft stuff" is a lie.',
      thesis: 'The brain builds tolerance, so the same material stops relieving the withdrawal it created. You are pulled across your own "red line" into harsher content — not because of who you are, but because the trap has no natural limiter.',
      teach: [
        'Like any drug, the body builds immunity. The same old clip stops fully relieving the pangs the last session created. So a tug of war begins: you want to stay on the safe side of your <span class="warn">red line</span>, but your brain keeps reaching for the forbidden clip. Over time the discomfort that remains <em>after</em> "taking the shoes off" keeps growing.',
        'Notice when you reach for it: <span class="accent">boredom or concentration. Stress or relaxation.</span> Those are opposites. What magic drug reverses the exact effect it had minutes earlier? None. Porn relieves none of them — it just happens to be there at those moments, so it takes the credit.',
        'Your mind and body evolved to reward what sustains life. They have no defence against <em>supernormal stimuli</em> — endless novelty brighter and edgier than anything in nature. In real life, checks and balances make you go do something else. Infinite porn has no limiter, so you spend your life in a virtual harem.',
        'And "I only watch the soft stuff"? Ask the honest test: if you could only get an unsafe genre tonight, would you stop masturbating? You know the answer. A user escalates to whatever feeds the monster. The thrill is the hunting, not the catch — which is why you edge, flicking tabs, chasing dopamine that leaves the instant you finish.'
      ],
      personalise: [
        { id: 'escalate', short: 'how their use changed over time', q: 'Compare what you watched when you started to what you watch now. Has it stayed the same, or drifted/escalated? Be specific.', placeholder: 'Trace the drift honestly.' },
        { id: 'occasions', short: 'the opposite occasions they use on', q: 'List the situations you reach for it. Do they include opposites — both bored AND needing focus, both stressed AND relaxing?', placeholder: 'When do you actually reach for it?' },
        { id: 'test', short: 'the "only soft stuff" honesty test', q: 'Run the test: if tonight you could only access a genre outside your "safe" line, would you really stop? What does your honest answer tell you?', placeholder: 'What does that reveal?' }
      ],
      quiz: {
        question: 'Why does porn use escalate over time, and why is the claim "I only watch the soft stuff, so I’m fine" a self-deception? Use the opposites point in your answer.',
        keyPoints: [
          'Tolerance: the same material stops relieving the withdrawal it created',
          'No natural limiter on supernormal stimuli, so you cross your own red line',
          'Used on opposite occasions (bored/focused, stressed/relaxed) — so it relieves none of them',
          'The "soft stuff" honesty test shows you escalate to whatever feeds the monster'
        ]
      },
      challenge: {
        stance: 'Argue that the user is the exception — they genuinely have stayed within their limits for years, never escalated, and have it under control. Push "moderation is clearly possible for me, so escalation talk is fear-mongering that does not apply to me."',
        opener: "Maybe that’s true for some people, but not me. I’ve watched the same kind of thing for years — no escalation, no spiral. I’ve clearly got it under control. So this ‘it always gets worse’ talk is just scare tactics that don’t apply to my actual track record. Why should I accept a story my own history contradicts?"
      }
    },

    {
      id: 'brainwash', n: 5, illus: 'brain',
      title: 'Brainwashing & Why Willpower Fails',
      subtitle: 'Why white-knuckling makes it worse, and what is really happening to your mind.',
      thesis: 'Years of cultural and self-brainwashing convince you porn has value. Willpower fights the symptom while leaving the belief intact — so it creates a miserable tug of war you eventually lose. You must remove the belief, not out-muscle the urge.',
      teach: [
        'From birth you have been marinated in the message that porn is just a normal modern thing, harmless, "boys will be boys". Once you are hooked, your own subconscious joins the chorus — it knows the little monster must be fed, and it blocks out everything that threatens the supply.',
        'The <span class="warn">willpower method</span> is fighting with one hand tied. You grit your teeth and resist, but you still <em>believe</em> you are giving up something precious. So you create a permanent tug of war: a craving you refuse to satisfy, day after day, depleting the same willpower you need for exercise, work, everything else. Fail there too, feel worthless, and the cascade drives you back.',
        'White-knuckling never removes the <em>reason</em> you use. It just turns porn into forbidden fruit — and forbidden fruit is exactly how you keep something precious. That is why willpower quitters are miserable, and why they relapse: they spend life feeling deprived.',
        'The escape is the opposite of force. <span class="accent">Remove the brainwashing</span> — see clearly that there is nothing of value to give up — and there is no tug of war left to lose. You are not resisting a pleasure. You are walking away from a con.'
      ],
      personalise: [
        { id: 'pastattempts', short: 'how willpower attempts went', q: 'Recall your past attempts to stop by sheer willpower. How did they feel while they lasted, and how did they end?', placeholder: 'What actually happened with the white-knuckle approach?' },
        { id: 'messages', short: 'the cultural messages they absorbed', q: 'What beliefs about porn or sex did you absorb from culture/friends that quietly told you this is normal and fine?', placeholder: 'Name the messages you swallowed.' },
        { id: 'deprived', short: 'whether resisting felt like deprivation', q: 'When you resisted by willpower, did it feel like freedom — or like deprivation and sacrifice? Why does that distinction matter?', placeholder: 'Deprivation, or relief?' }
      ],
      quiz: {
        question: 'Why does the willpower method fail according to EasyPeasy, and how is the "easy" way fundamentally different?',
        keyPoints: [
          'Willpower leaves the belief intact, so you still feel you sacrifice something precious',
          'It creates an ongoing tug of war / forbidden fruit you eventually lose',
          'It depletes willpower needed elsewhere; failure cascades back into use',
          'The easy way removes the belief, so there is nothing to resist and no deprivation'
        ]
      },
      challenge: {
        stance: 'Argue that quitting anything hard requires discipline and willpower — that is just maturity. Mock the idea that you can quit an addiction "without willpower" as a gimmick; insist real change demands grit and that wanting an easy way is laziness.',
        opener: "‘Quit without willpower’ — that’s a gimmick and you know it. Every worthwhile thing takes discipline. Quitting an addiction without effort? Please. Wanting it to be ‘easy’ is just looking for a shortcut so you don’t have to do the hard work. Real men white-knuckle through. Why should I believe an addiction just dissolves because I changed my mind about it?"
      }
    },

    {
      id: 'crutches', n: 6, illus: 'shoe',
      title: 'The False Crutches',
      subtitle: 'Stress, boredom, focus, relaxation, energy — porn props up none of them.',
      thesis: 'Every "reason" you use — stress relief, boredom, concentration, relaxation, energy, winding down at night — is a brainwashing aspect. Porn does not deliver any of them; it manufactures a deficit and then sells you a fake fix.',
      teach: [
        'You tell yourself porn helps you handle stress, kill boredom, concentrate, relax, recharge, or get through the night. Examine it: these are <span class="warn">opposite states</span>. Nothing genuinely relieves stress AND boredom, focus AND relaxation. A single drug cannot be all things — unless it relieves none of them and merely fills the moment.',
        'The "stress relief" is the cruelest illusion. Non-users handle ordinary stress fine. The user adds a <em>second</em> stress — the gnawing of the little monster — on top of life’s real ones, then briefly silences that one and calls it relief. You did not relax. You quieted a noise you created, while life’s actual stress sits untouched.',
        'Boredom is the same trick in reverse. Porn does not make a dull evening rich; it numbs you to it and steals the hours you could have spent building a life that is not boring. The same logic dismantles "concentration", "relaxation", and "energy" one by one.',
        'See it plainly: <span class="accent">porn solves no problem you had before porn.</span> Every crutch it offers is a crutch for a limp it gave you.'
      ],
      personalise: [
        { id: 'mycrutch', short: 'their #1 justification', q: 'Which crutch do YOU lean on most — "it relieves my stress", "kills boredom", "helps me sleep"? Name your number-one justification.', placeholder: 'Your most-used excuse.' },
        { id: 'dismantle', short: 'dismantling their own crutch', q: 'Take that crutch and dismantle it: did a non-user version of you (or a non-user you know) genuinely fail to handle that situation without porn?', placeholder: 'Does the crutch survive scrutiny?' },
        { id: 'opposites', short: 'noticing the opposite states', q: 'Have you used it to BOTH wind down AND wake up, to BOTH focus AND escape? What does its being all things to all moods reveal?', placeholder: 'What does that contradiction prove?' }
      ],
      quiz: {
        question: 'Pick the crutch you most believe in (stress, boredom, focus, relaxation, energy) and explain why, according to the book, porn does not actually provide it.',
        keyPoints: [
          'The "crutches" are opposite states — one thing cannot genuinely deliver all of them',
          'Porn adds the little-monster stress on top of real stress, then silences only its own',
          'It numbs you to boredom and steals time rather than enriching the moment',
          'It solves no problem that existed before porn — every crutch is for a limp it caused'
        ]
      },
      challenge: {
        stance: 'Argue concretely from stress: life is genuinely hard, the user is genuinely stressed/lonely/bored, and porn genuinely takes the edge off in the moment. Push "some relief is better than none — are you really saying I should just sit in the discomfort?"',
        opener: "But my stress is real. My loneliness is real. After a brutal day, porn genuinely takes the edge off — I feel it. You’re telling me to just sit in that discomfort with nothing? Some relief is better than none. Are you seriously arguing I should give up the one thing that reliably helps me decompress, and get nothing back?"
      }
    },

    {
      id: 'void', n: 7, illus: 'voidArt',
      title: 'What Am I Giving Up? (The Beautiful Void)',
      subtitle: 'Nothing. There is nothing to give up — only a disease to escape.',
      thesis: 'The phrase "giving up" is itself the brainwashing. You sacrifice nothing. The faint void you fear is just the little monster dying — and like a cured sore, it shrinks day by day into freedom.',
      teach: [
        'The words "giving up" smuggle in a lie: that you are losing something precious. The truth is the reverse — you are <span class="accent">freeing yourself from a disease and gaining everything</span>: health, energy, time, peace of mind, confidence, self-respect, freedom. So stop saying "giving up". Say escaping.',
        'Picture a cold sore and a free tube of ointment. Each time it returns you reapply, and it vanishes — but it comes back bigger, more often, and you grow terrified and dependent. Then you learn the truth: <em>the ointment was causing the sore.</em> Stop using it and the sore heals on its own.',
        'Would it take willpower to stop the ointment? Would you mope? Of course not. You had an awful problem you thought was incurable, and you found the cure. Even if healing took time, each day you would feel marvellous watching it shrink. <span class="accent">That is the magic of quitting porn.</span>',
        'The "void" you are afraid of is not a hole where pleasure used to be. It is just the little monster going hungry and dying — a faint, fading feeling, not pain. It is the sore healing. There is nothing to mourn in the disappearance of a disease.'
      ],
      personalise: [
        { id: 'list', short: 'what they actually gain by escaping', q: 'Forget "giving up". Write the list of what you actually GAIN by escaping — be concrete and personal to your life.', placeholder: 'Health, time, confidence... what specifically, for you?' },
        { id: 'ointment', short: 'seeing porn as the ointment', q: 'In the cold-sore story, the ointment caused the sore. Where in your own life have you blamed the "sore" on everything except the ointment?', placeholder: 'What did you misattribute the discomfort to?' },
        { id: 'voidfear', short: 'reframing the void', q: 'When you picture the empty "void" after quitting — can you reframe it as the sore healing rather than a loss? Try it in your own words.', placeholder: 'Loss, or healing?' }
      ],
      quiz: {
        question: 'Why does the book insist there is "nothing to give up", and how does the cold-sore/ointment story reframe the empty feeling you fear after quitting?',
        keyPoints: [
          '"Giving up" is brainwashing implying sacrifice; you actually gain (health, time, freedom...)',
          'The ointment CAUSED the sore — porn causes the discomfort it appears to soothe',
          'Stopping needs no willpower once you see the cause; you rejoice as it heals',
          'The "void" is just the little monster dying — a fading feeling, not a real loss'
        ]
      },
      challenge: {
        stance: 'Argue that there IS something real being given up — genuine arousal, novelty, an easy reliable outlet, a private comfort. Push that "nothing to give up" is denial, and pretending the loss is zero is dishonest and will backfire when reality hits.',
        opener: "‘Nothing to give up’ is just denial dressed up as wisdom. Of course there’s something — an easy, private, reliable release whenever I want it, endless novelty, no rejection. That’s real. Pretending I’m losing literally nothing is a lie I’ll see through the first hard night, and then the whole house of cards falls. Why lie to myself that the loss is zero?"
      }
    },

    {
      id: 'willpower', n: 8, illus: 'willpower',
      title: 'The Willpower Method vs. The Easy Way',
      subtitle: 'Why cutting down, substitutes, and "just one peek" re-spring the trap.',
      thesis: 'Cutting down, substitutes, and "just one peek" all keep porn precious and re-arm the trap. The only clean escape is a complete, certain decision — because partial measures keep the craving alive and reinstate the addiction.',
      teach: [
        '<span class="warn">Cutting down</span> is the worst of all worlds. By rationing it, you make each session precious, keep the little monster alive, and spend every gap in a state of wanting-but-not-having — the exact misery you are trying to end. You install the tug of war permanently.',
        '<span class="warn">Substitutes</span> are a confession that you are making a sacrifice. Reach for a snack, a scroll, anything to "replace" porn, and you are telling yourself you lost something that needs replacing. You strengthen the big monster and often pick up a second addiction.',
        'And <span class="warn">"just one peek"</span> — there is no such thing. Porn is a chain reaction. One session re-floods the water slide, the dopamine leaves, and the little voice returns: "you haven’t kicked it, have one more." That is how every "I’ll just check if I still want it" ends with you hooked again.',
        'The easy way is the clean cut: <span class="accent">decide you have had your last session, and never question the decision.</span> Not hoping, not testing — knowing. Certainty is what makes it effortless, because it is doubt and moping, not the chemical itch, that create the suffering.'
      ],
      personalise: [
        { id: 'cuttingdown', short: 'their experience cutting down', q: 'Have you tried "cutting down" or a streak-with-rules approach? What did the gaps between sessions actually feel like?', placeholder: 'How did rationing feel?' },
        { id: 'justone', short: 'how "just one" ended before', q: 'Recall a time you told yourself "just one peek" or "just to see if I still want it". How did that actually end?', placeholder: 'Where did "just one" lead?' },
        { id: 'certainty', short: 'hope vs. certainty', q: 'What is the difference, for you, between HOPING you’ll stop and KNOWING you have? Which have you actually done before?', placeholder: 'Have you ever truly decided, with no back door?' }
      ],
      quiz: {
        question: 'Why do cutting down, substitutes, and "just one peek" all fail — and what specifically makes the "easy way" work instead?',
        keyPoints: [
          'Cutting down keeps it precious and the monster alive — permanent tug of war',
          'Substitutes admit a sacrifice and can breed a new addiction',
          '"Just one peek" is a chain reaction that re-hooks you — there is no such thing',
          'The easy way = a complete, certain, never-questioned decision; doubt causes the pain'
        ]
      },
      challenge: {
        stance: 'Argue for moderation as the mature, sustainable path: total abstinence is extreme and brittle, "everything in moderation" is wiser, and a once-a-week controlled allowance is more realistic than a rigid all-or-nothing vow that will snap.',
        opener: "All-or-nothing is brittle and you know it. Everything in moderation — that’s the mature, sustainable approach to anything. A controlled, occasional allowance is far more realistic than some rigid lifelong vow that’ll snap the moment life gets hard. Total abstinence is the extreme position here. Why is the balanced, moderate path wrong?"
      }
    },

    {
      id: 'casual', n: 9, illus: 'redline',
      title: 'The Casual & Scrolling User',
      subtitle: 'The same trap at a lower dose — and its cousins on every feed.',
      thesis: 'Casual use is the identical trap on a lower dose, not a safe middle ground — and the same mechanism powers compulsive scrolling on YouTube, Twitch, Instagram. Lower dose does not mean free; it means quietly hooked.',
      teach: [
        'The casual user is not safely in control — they are in the same trap, paying a smaller fee on the same loan. The feedback is just quieter: often younger, single, or infrequent enough that the damage has not registered yet. "I only use occasionally" is not proof of freedom; it is the early, subtle stage where the hook is hardest to feel.',
        'The honest measure is not how little you use but <span class="accent">whether you could take it or leave it forever without a flicker of loss.</span> If the thought of "never again" causes even a small pang, the little monster is alive — dose is irrelevant.',
        'And the mechanism is not unique to porn. The endless feed — YouTube, Twitch, Instagram, shorts — runs the same supernormal-stimulus loop: novelty, dopamine, tolerance, the empty feeling when you stop, the reach to start again. Same trap, different harem.',
        'So do not bargain your way to "casual" as a destination. Casual is not the safe shore. It is the shallow end of the same water you are trying to climb out of.'
      ],
      personalise: [
        { id: 'control', short: 'their belief that they are in control', q: 'If you think of yourself as "not that bad" or "in control" — test it: could you genuinely never use again with zero sense of loss? What does the answer reveal?', placeholder: 'Could you truly take it or leave it forever?' },
        { id: 'feeds', short: 'the same loop in their scrolling', q: 'Where else in your life do you see this exact loop — endless novelty, the empty feeling when you stop, the reach to start again?', placeholder: 'Which feeds run the same trap on you?' },
        { id: 'minimize', short: 'how they minimize it', q: 'What words do you use to minimize your use to yourself ("just sometimes", "only when...")? Why might that language itself be the trap?', placeholder: 'How do you talk yourself into "it is fine"?' }
      ],
      quiz: {
        question: 'Why is being a "casual user" not a safe middle ground, and how does the same mechanism show up in compulsive scrolling?',
        keyPoints: [
          'Casual use is the same trap at lower dose — quieter feedback, not freedom',
          'The real test is "take it or leave it forever with zero loss", not how little you use',
          'A pang at "never again" proves the little monster is alive regardless of dose',
          'Endless feeds (YouTube/Twitch/Instagram) run the identical supernormal-stimulus loop'
        ]
      },
      challenge: {
        stance: 'Argue that there is an obvious difference between an addict and a casual user, and lumping them together is fear-mongering that cheapens the word "addiction". Push: "occasional use that does not harm my life is just a normal part of being human, not a disease."',
        opener: "Lumping a guy who watches occasionally in with a heavy addict is just fear-mongering — it cheapens the whole idea of addiction. Plenty of people use now and then and live totally normal, healthy lives. Occasional use that doesn’t wreck anything isn’t a ‘disease’, it’s just being a normal human. Why pathologize something harmless?"
      }
    },

    {
      id: 'easyway', n: 10, illus: 'key',
      title: 'The Easy Way to Stop',
      subtitle: 'Two moves: decide it is your last, and rejoice instead of moping.',
      thesis: 'Stopping requires only two things: decide you will never use again, and do not mope — rejoice. The difficulty was never the chemical; it is doubt and moping. Certainty makes it effortless, and the moment you decide, you are already free.',
      teach: [
        'After all the dismantling, the method itself is almost insultingly simple. Two moves: <span class="accent">(1) decide you are never going to watch porn again, and (2) do not mope about it — rejoice.</span> Everything before this existed only so that the decision would finally stick.',
        'It took the author a long time to understand why his final attempt was effortless when every white-knuckle attempt was black depression. The reason: <em>the terrifying withdrawal pangs do not exist.</em> It is doubt and uncertainty that create the pangs. It is easy to stop — only indecision and moping make it hard.',
        'So the whole game is to make the decision <span class="accent">certain and final</span>. Not hoping you have quit — knowing. Never questioning it; the opposite — quietly rejoicing. Get these clear first: you can do it (nothing is different about you), there is nothing to give up, there is no such thing as one peek, this is addiction not a habit, and the disease is separate from "you".',
        'The instant you make that final decision, you are <span class="accent">already a non-user.</span> A user is the poor soul still destroying themselves; a non-user is someone who does not. You do not wait for the chemistry to clear — you get out and enjoy life now, knowing you are free from this moment.'
      ],
      personalise: [
        { id: 'ready', short: 'whether they can decide now', q: 'Knowing everything so far — can you make the decision, right now, that the last session was the last? If you hesitate, what exactly is still unconvinced?', placeholder: 'Can you decide now? If not, what is blocking it?' },
        { id: 'rejoice', short: 'reframing it as gladness', q: 'Instead of "I can’t have it anymore", write how you would say it as gladness — "isn’t it wonderful that...". Put it in your own words.', placeholder: '"Isn’t it wonderful that I never have to..."' },
        { id: 'nonuser', short: 'seeing themselves as already free', q: 'Try saying it: "I am a non-user, from now." How does claiming that identity now (not after weeks) change the feeling?', placeholder: 'What shifts when you are free already?' }
      ],
      quiz: {
        question: 'What are the two things the easy method actually requires, and why does certainty (not willpower) make it effortless?',
        keyPoints: [
          'Decide you will never use again, AND do not mope — rejoice',
          'Withdrawal pangs are not the problem; doubt and moping create the suffering',
          'Certainty/finality removes the tug of war, making it easy',
          'The instant you decide, you are already a non-user — no waiting period to "earn" freedom'
        ]
      },
      challenge: {
        stance: 'Argue that "just decide and never question it" is naive and even dangerous — that refusing to ever re-examine a decision is rigid, that everyone relapses, and that one slip will therefore shatter this fragile "certainty" and prove the whole method hollow.',
        opener: "‘Decide once and never question it’ sounds great until the first slip — and everyone slips. Then your precious ‘certainty’ shatters and you’re worse off than before, because now the magic method failed too. Refusing to ever re-examine a decision is just rigidity. Isn’t this ‘certainty’ a fragile bluff that one bad night destroys?"
      }
    },

    {
      id: 'withdrawal', n: 11, illus: 'revelation',
      title: 'The Withdrawal Period & Relapse',
      subtitle: 'What to expect, why "testing it" re-hooks you, and the moment of revelation.',
      thesis: 'Withdrawal is mild and brief — a faint restlessness, not agony — and ends in a "moment of revelation" where the last thread snaps. Relapse comes almost entirely from "testing" whether you still want it; the cure is to know that once you close the browser, it is finished.',
      teach: [
        'Expect a few days where porn is simply not the main occupation of your mind anymore — usually the little monster is mostly gone in about five days, fully within three weeks. But drop the idea that you must <em>suffer</em> for three weeks, or that something magical flips at the end. Nothing flips. If you mope through the three weeks, you will mope after them; if you rejoice from the start, temptation simply fades.',
        'Then comes the <span class="accent">moment of revelation</span> — often within days. Usually in a stressful or social moment you once "needed" porn to handle, you suddenly realise you handled it, enjoyed it, and the thought of porn never even crossed your mind. The sky looks brighter. The last thread is cut. The more addicted you were, the more wonderful this moment is — and it lasts a lifetime.',
        'Most serious attempts die around three weeks for one reason: <span class="warn">testing it.</span> You sense the desire is gone, so you "prove" it by visiting once. The fresh dopamine greases the slide, it leaves, and the little voice returns: "you haven’t kicked it, have another." You wait a safe gap, conclude "no harm done", and you are already sliding back.',
        'So here is the key that protects you: it is not about waiting for revelation. <span class="accent">Once you close the browser, it is finished.</span> You have cut the oxygen to the little monster. No force on earth can re-hook you unless you mope or test it. Go live — cope with life from the start — and the moment will arrive on its own.'
      ],
      personalise: [
        { id: 'pasttest', short: 'how "testing it" re-hooked them', q: 'Have you ever broken a streak by "just testing" whether you still wanted it? Walk through how that actually unfolded.', placeholder: 'How did "testing" go last time?' },
        { id: 'expectation', short: 'their belief that withdrawal is agony', q: 'What do you currently expect withdrawal to feel like? Where did that expectation of suffering come from?', placeholder: 'What are you bracing for, and why?' },
        { id: 'cope', short: 'a real moment they could reframe', q: 'Name a stressful or lonely moment coming up. Picture meeting it WITHOUT porn and it going fine — describe it.', placeholder: 'Picture coping, and the thought never even arising.' }
      ],
      quiz: {
        question: 'What should you actually expect during withdrawal, why do most attempts fail around three weeks, and what is the "moment of revelation"?',
        keyPoints: [
          'Withdrawal is mild (faint restlessness), mostly gone ~5 days, gone within ~3 weeks',
          'Do not wait to suffer or expect a magic flip; moping prolongs it, rejoicing dissolves it',
          'Most fail at ~3 weeks by "testing" — one visit re-greases the slide and re-hooks',
          'The key: once you close the browser it is finished; the moment of revelation arrives on its own'
        ]
      },
      challenge: {
        stance: 'Speak as the little monster / addictive voice itself, mid-withdrawal: reasonable, sympathetic, using "you deserve it after the progress you made", "just once to prove you are free", "this is too hard, nobody would blame you". Be the seductive relapse voice the user must recognise and refuse.',
        opener: "Hey — look how well you’ve done. Honestly, you’ve proven your point. You’re clearly free now, so what would one time even matter? Just once, to confirm you don’t need it — and then you’ll know for sure. You’ve earned a little reward after all this effort. Nobody would blame you. Come on… what’s the harm in proving you’re in control?"
      }
    },

    {
      id: 'instructions', n: 12, illus: 'avrt',
      title: 'The Instructions, Affirmations & Recognising the Voice',
      subtitle: 'Locking it in — and learning to hear the addictive voice as "not you".',
      thesis: 'Freedom is sealed by following the instructions, rejoicing, and recognising the addictive voice (AVRT): the craving "I" is the beast in the lower brain, not you. When you say no and it switches from "I" to "you/we", that is proof it was never you.',
      teach: [
        'The instructions are simple and final: keep an open mind, start with a feeling of elation, ignore advice that conflicts with this, refuse any "temporary fix", get it clear that porn gives no genuine pleasure or crutch, do it now, <span class="accent">make the decision never to watch again and never question it</span>, remember there is no such thing as one peek — and never watch again.',
        'Then carry the affirmations, plainly: <em>"I’m free from the slavery of porn. It’s easy to ignore my thoughts about porn. Bye-bye urges. Beating this gets easier day by day. I enjoy my porn-free, light, easy life."</em> Not as magic spells — as the simple truth you now actually believe.',
        'Finally, the sharpest tool: <span class="accent">recognising the addictive voice</span> (Trimpey’s AVRT). Picture two brains — the lower animal brain where the addiction lives ("the beast"), and you, in the higher brain. The beast cannot move your hands; it can only hijack your inner voice. It hides behind the word "I": <em>"I could really go for it right now, I deserve it."</em>',
        'Here is the trick that exposes it. Say <span class="warn">no</span>, and listen: the voice switches pronouns. "I want it" becomes "<em>oh come on, YOU know you want it</em>", "WE deserve this". That switch from "I" to "you/we" is hard proof it was never you. The fear or sadness you feel when you refuse is coming from <em>it</em>, not you — and recognising that, you can feel joy instead of giving in.'
      ],
      personalise: [
        { id: 'voicewords', short: 'their addictive voice’s exact words', q: 'What are the exact "I" sentences your addictive voice uses on you? Write them out — "I deserve...", "I could just...".', placeholder: 'Quote the beast word-for-word.' },
        { id: 'separate', short: 'separating the voice from themselves', q: 'Rewrite each of those sentences as the beast talking AT you ("you know you want it..."). How does hearing it as "not you" change its power?', placeholder: 'Turn "I" into "you/we" and notice the shift.' },
        { id: 'commit', short: 'their final decision in their own words', q: 'In one or two sentences, write YOUR final decision — the thing you will never question. Make it yours.', placeholder: 'Your last word on it.' }
      ],
      quiz: {
        question: 'Explain the addictive-voice technique (AVRT) in your own words: who is "the beast", how does it disguise itself, and what exposes it as "not you"?',
        keyPoints: [
          'The beast = the addiction in the lower brain; it cannot act, only hijack your inner voice',
          'It disguises itself behind the pronoun "I" ("I deserve it", "I want it now")',
          'Saying no makes it switch to "you/we" — proof it was never you',
          'The fear/sadness on refusing comes from IT, not you; recognise it and feel joy instead'
        ]
      },
      challenge: {
        stance: 'Final boss: combine the strongest lines from earlier — it is my choice, it is just biology, some relief is better than none, moderation is mature, one slip proves the method is fake. Probe for any remaining crack in the user’s conviction and push hard on whichever rebuttal is weakest. Concede only to a genuinely complete, integrated answer.',
        opener: "Last stand — and I’ll use everything. It’s your free choice, it’s hardwired biology, some relief beats none, moderation is the mature path, and the second you slip this whole ‘certainty’ collapses anyway. You’ve heard the book’s answers. But do YOU actually believe them, all the way down, with no asterisk? Show me there isn’t a single crack left. Convince me — or admit one of these still has a hold on you."
      }
    }
  ];

  window.CURRICULUM = CURRICULUM;
  window.PASS_THRESHOLD = 70;      // module unlock threshold
  window.OVERALL_THRESHOLD = 75;   // final unlock threshold
})();
