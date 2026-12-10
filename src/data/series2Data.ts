import type {SeriesData} from '../types/schema';

/**
 * SERIES 2 — "GLITCHES IN THE MIND" (Cognitive Biases That Hijack Your Reality)
 * 8-part deep dive into the bugs in human perception.
 *
 * S2_EP1 scene table is transcribed 1:1 from Worksheet 2 §"Episode 1 (Part 1/8)".
 * Parts 2–8 are captured from the narrative/visual map.
 */
export const series2Data: SeriesData = {
  seriesId: 'S2',
  seriesTitle: 'Glitches in the Mind',
  premise:
    'An 8-part deep dive into the hidden bugs in human perception — why smart people make irrational decisions, fall for illusions and misread reality.',
  episodes: [
    {
      episodeId: 'S2_EP1',
      seriesTitle: 'Glitches in the Mind',
      partNumber: 1,
      totalParts: 8,
      title: 'The Anchoring Trap',
      voiceoverFile: 'audio/series2/s2_ep1_vo.mp3',
      script:
        "Pick a number between one and one hundred... right now. Whatever number you just thought of... is quietly rigging your next decision. Psychologists call this the Anchoring Glitch. The very first piece of information your brain hears—even if it's completely random—becomes an invisible weight on the scale. Every judgment you make afterward... is measured against that fake anchor. You aren't choosing freely. You're reacting to the first number planted in your head. Tomorrow in Part 2... I'll show you how your own memory rewrites the past to protect your ego.",
      cliffhanger:
        "Tomorrow in Part 2 — how your own memory rewrites the past to protect your ego.",
      scenes: [
        {
          id: 's2_e1_01',
          durationInFrames: 90,
          bgTheme: 'void_leather',
          watermarkGlyph: '?',
          setupText: 'pick a number between',
          highlightWord: '1 & 100',
          trailingText: 'right now',
          textAnimation: 'pop_slam',
          imageMotion: 'none',
          transitionIn: 'hard_cut',
          playSfx: 'tick',
          visual: 'None — immediate viewer-participation hook.',
          voWeight: 2,
        },
        {
          id: 's2_e1_02',
          durationInFrames: 120,
          bgTheme: 'void_leather',
          watermarkGlyph: 'NONE',
          setupText: 'that single number is',
          highlightWord: 'RIGGING',
          trailingText: 'your next choice',
          textAnimation: 'split_focus',
          imageFile: 'images/series2/ep1_s2.png',
          imageMotion: 'reveal_from_bottom',
          transitionIn: 'purple_flash',
          playSfx: 'sub_hit',
          visual: 'Heavy obsidian ship anchor glowing with violet veins.',
          voWeight: 2,
        },
        {
          id: 's2_e1_03',
          durationInFrames: 120,
          bgTheme: 'slate_shift',
          watermarkGlyph: 'GRID',
          setupText: 'psychologists call it the',
          highlightWord: 'ANCHORING',
          trailingText: 'glitch',
          textAnimation: 'pop_slam',
          imageFile: 'images/series2/ep1_s3.png',
          imageMotion: 'slow_push_in',
          transitionIn: 'hard_cut',
          playSfx: 'sub_hit',
          visual: 'Tilted matte grey balance scale weighed down by a purple cube.',
          voWeight: 2,
        },
        {
          id: 's2_e1_04',
          durationInFrames: 135,
          bgTheme: 'void_leather',
          watermarkGlyph: 'RINGS',
          setupText: 'every judgment measures against a',
          highlightWord: 'FAKE',
          trailingText: 'starting point',
          textAnimation: 'slide_up_mask',
          imageFile: 'images/series2/ep1_s4.png',
          imageMotion: 'float_hover',
          transitionIn: 'hard_cut',
          playSfx: 'whoosh',
          visual: 'Dark glass prism bending one beam into crooked purple rays.',
          voWeight: 2,
        },
        {
          id: 's2_e1_05',
          durationInFrames: 105,
          bgTheme: 'ash_invert',
          watermarkGlyph: '*',
          setupText: "you aren't choosing freely. you're",
          highlightWord: 'REACTING',
          textAnimation: 'pop_slam',
          imageMotion: 'none',
          transitionIn: 'hard_cut',
          playSfx: 'sub_hit',
          visual: 'None — high-contrast ash grey inversion beat.',
          voWeight: 1,
        },
        {
          id: 's2_e1_06',
          durationInFrames: 120,
          bgTheme: 'void_leather',
          watermarkGlyph: '?',
          setupText: 'part 2 tomorrow: how your brain',
          highlightWord: 'REWRITES',
          trailingText: 'your memories',
          textAnimation: 'slide_up_mask',
          imageFile: 'images/series2/ep1_s6.png',
          imageMotion: 'shake_tension',
          transitionIn: 'zoom_whip',
          playSfx: 'whoosh',
          visual: 'Obsidian labyrinth cube dissolving into violet dust.',
          voWeight: 2,
        },
      ],
    },
  ],
  upcoming: [
    {
      partNumber: 2,
      episodeId: 'S2_EP2',
      title: 'The Hindsight Virus',
      coreConcept:
        'Every recall is a rebuild: the brain edits the file to match what you believe today.',
      cliffhanger:
        'If you can’t trust your memories, wait until Part 3 — why you follow crowds even when they are wrong.',
    },
    {
      partNumber: 3,
      episodeId: 'S2_EP3',
      title: 'The Conformity Glitch',
      coreConcept:
        'Social rejection activates the same pain centres as physical injury, so people deny obvious truth to fit in (the Asch effect).',
      cliffhanger:
        'Conformity traps you in groups. Part 4 exposes the trap that keeps you stuck in bad investments, jobs and relationships.',
    },
    {
      partNumber: 4,
      episodeId: 'S2_EP4',
      title: 'The Sunk Cost Prison',
      coreConcept:
        'Losses hurt twice as much as equivalent gains, trapping you in failing paths because you already paid the entry price.',
      cliffhanger:
        'Loss aversion blinds you to bad choices. Next: why the more confident someone sounds, the less they usually know.',
    },
    {
      partNumber: 5,
      episodeId: 'S2_EP5',
      title: 'The Dunning-Kruger Blindspot',
      coreConcept:
        'Incompetence masks itself: the skills that produce a right answer are the same skills needed to recognise a wrong one.',
      cliffhanger:
        "False confidence is loud. Part 6 reveals why your brain suddenly sees a new word or car everywhere.",
    },
    {
      partNumber: 6,
      episodeId: 'S2_EP6',
      title: 'The Frequency Illusion',
      coreConcept:
        'The brain filters out 99% of sensory data; once a concept is tagged important, the RAS highlights it everywhere.',
      cliffhanger:
        "Your brain only shows you what you tell it to look for. Tomorrow: how confirmation bias builds an echo chamber.",
    },
    {
      partNumber: 7,
      episodeId: 'S2_EP7',
      title: 'The Echo Chamber Loop',
      coreConcept:
        'We do not search for truth — we search for evidence that we were right all along, deleting contradictions.',
      cliffhanger:
        'Seven glitches in the human operating system. Tomorrow, the single habit that patches all of them.',
    },
    {
      partNumber: 8,
      episodeId: 'S2_EP8',
      title: 'The Metacognition Patch',
      coreConcept:
        'Stepping outside your own thoughts breaks automatic bias loops and restores conscious control.',
      cliffhanger:
        'Series 2 complete: the observer sphere rises above the labyrinth and sees the exit path from above.',
    },
  ],
};

export const S2_EP1 = series2Data.episodes[0];
