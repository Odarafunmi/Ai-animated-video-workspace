import type {SeriesData} from '../types/schema';

/**
 * SERIES 1 — "THE INVISIBLE ARCHITECTS" (How People Subconsciously Control You)
 * 8-part investigative breakdown of hidden psychological triggers.
 *
 * S1_EP1 scene table is transcribed 1:1 from Worksheet 2 §"Episode 1 (Part 1/8)".
 * Parts 2–8 are captured from the narrative/visual map and become full scenes as
 * their breakdown tables land.
 */
export const series1Data: SeriesData = {
  seriesId: 'S1',
  seriesTitle: 'The Invisible Architects',
  premise:
    'An 8-part investigative breakdown of the hidden psychological triggers used in daily conversations, social hierarchies and persuasion — and how to reverse them.',
  episodes: [
    {
      episodeId: 'S1_EP1',
      seriesTitle: 'The Invisible Architects',
      partNumber: 1,
      totalParts: 8,
      title: 'The Silence Trap',
      voiceoverFile: 'audio/series1/s1_ep1_vo.mp3',
      script:
        "Here's a secret... nobody in power will ever admit. When someone asks you a difficult question... your brain panics to fill the silence. That panic is a leash. Watch what happens when you stop talking... three seconds early. The other person's mind perceives a vacuum—and rushes to fill it with the truth they were hiding. Silence isn't weakness. It is leverage. Tomorrow in Part 2... I'll show you the exact four words that make anyone reveal their real motive.",
      cliffhanger:
        "Tomorrow in Part 2 — the exact four words that make anyone reveal their real motive.",
      scenes: [
        {
          id: 's1_e1_01',
          durationInFrames: 75,
          bgTheme: 'void_leather',
          watermarkGlyph: '?',
          setupText: "here's a secret",
          highlightWord: 'NOBODY',
          trailingText: 'in power admits',
          textAnimation: 'pop_slam',
          imageMotion: 'none',
          transitionIn: 'hard_cut',
          playSfx: 'sub_hit',
          visual: 'None — pure kinetic hook.',
          voWeight: 1,
        },
        {
          id: 's1_e1_02',
          durationInFrames: 120,
          bgTheme: 'void_leather',
          watermarkGlyph: 'NONE',
          setupText: 'your brain panics to fill',
          highlightWord: 'SILENCE',
          textAnimation: 'split_focus',
          imageFile: 'images/series1/ep1_s2.png',
          imageMotion: 'reveal_from_bottom',
          transitionIn: 'purple_flash',
          playSfx: 'whoosh',
          visual: 'Cracked porcelain hourglass with glowing purple sand.',
          voWeight: 2,
        },
        {
          id: 's1_e1_03',
          durationInFrames: 105,
          bgTheme: 'slate_shift',
          watermarkGlyph: 'RINGS',
          setupText: 'that panic is a',
          highlightWord: 'LEASH',
          textAnimation: 'pop_slam',
          imageFile: 'images/series1/ep1_s3.png',
          imageMotion: 'shake_tension',
          transitionIn: 'hard_cut',
          playSfx: 'sub_hit',
          visual: 'Metallic silver chain link glowing violet at the centre.',
          voWeight: 1,
        },
        {
          id: 's1_e1_04',
          durationInFrames: 135,
          bgTheme: 'void_leather',
          watermarkGlyph: 'NONE',
          setupText: 'stop talking',
          highlightWord: '3 SECONDS',
          trailingText: 'early',
          textAnimation: 'slide_up_mask',
          imageFile: 'images/series1/ep1_s4.png',
          imageMotion: 'pulse_beat',
          transitionIn: 'hard_cut',
          playSfx: 'tick',
          visual: 'Minimalist matte black stopwatch with a purple hand.',
          voWeight: 2,
        },
        {
          id: 's1_e1_05',
          durationInFrames: 150,
          bgTheme: 'void_leather',
          watermarkGlyph: 'GRID',
          setupText: 'their mind rushes to',
          highlightWord: 'CONFESS',
          trailingText: 'what they hide',
          textAnimation: 'split_focus',
          imageFile: 'images/series1/ep1_s5.png',
          imageMotion: 'slow_push_in',
          transitionIn: 'purple_flash',
          playSfx: 'sub_hit',
          visual: 'Half-shattered dark grey mask revealing purple light inside.',
          voWeight: 2,
        },
        {
          id: 's1_e1_06',
          durationInFrames: 105,
          bgTheme: 'ash_invert',
          watermarkGlyph: '*',
          setupText: "silence isn't weakness. it is",
          highlightWord: 'LEVERAGE',
          textAnimation: 'pop_slam',
          imageMotion: 'none',
          transitionIn: 'hard_cut',
          playSfx: 'sub_hit',
          visual: 'None — high-contrast ash grey inversion beat.',
          voWeight: 1,
        },
        {
          id: 's1_e1_07',
          durationInFrames: 120,
          bgTheme: 'void_leather',
          watermarkGlyph: '?',
          setupText: 'part 2 tomorrow:',
          highlightWord: '4 WORDS',
          trailingText: 'that expose motives',
          textAnimation: 'slide_up_mask',
          imageFile: 'images/series1/ep1_s7.png',
          imageMotion: 'float_hover',
          transitionIn: 'zoom_whip',
          playSfx: 'whoosh',
          visual: 'Obsidian keyhole emitting a sharp purple beam.',
          voWeight: 1,
        },
      ],
    },
  ],
  upcoming: [
    {
      partNumber: 2,
      episodeId: 'S1_EP2',
      title: 'The "Labeling" Illusion',
      coreConcept:
        "Naming someone's negative emotion out loud deactivates the amygdala's fight-or-flight response (tactical empathy).",
      cliffhanger:
        'Once their guard drops you have a 10-second window — tomorrow, how to plant an idea so they think it was theirs.',
    },
    {
      partNumber: 3,
      episodeId: 'S1_EP3',
      title: 'The Inception Effect',
      coreConcept:
        "Never give a direct command: offer two curated options where both paths lead to your outcome, triggering the brain's autonomy reward loop.",
      cliffhanger:
        'This works one-on-one. But when an entire room turns against you? That\u2019s Part 4.',
    },
    {
      partNumber: 4,
      episodeId: 'S1_EP4',
      title: 'The Spotlight Fallacy',
      coreConcept:
        'People overestimate how much others notice their mistakes by 50%, and subconsciously mirror whoever holds the calmest posture.',
      cliffhanger:
        "Calmness gives you status — until someone baits your ego. In Part 5, learn the 'Grey Rock' counter-move.",
    },
    {
      partNumber: 5,
      episodeId: 'S1_EP5',
      title: 'Weaponized Indifference',
      coreConcept:
        'Manipulators feed on emotional spikes. Responding with zero emotional friction starves their dopamine loop.',
      cliffhanger:
        "Next, the subtle body-language cue that reveals when someone is lying to your face.",
    },
    {
      partNumber: 6,
      episodeId: 'S1_EP6',
      title: 'The Cognitive Load Tell',
      coreConcept:
        'Lying costs ~30% more working memory than truth. Ask an unexpected spatial or reverse-chronological question.',
      cliffhanger:
        'Spotting a lie is easy. Making someone instantly trust you in 7 seconds is harder — until tomorrow.',
    },
    {
      partNumber: 7,
      episodeId: 'S1_EP7',
      title: 'The Chameleon Loop',
      coreConcept:
        "Matching breathing pace and vocal tempo activates mirror neurons and creates instant subconscious familiarity.",
      cliffhanger:
        "You now hold seven psychological levers. Tomorrow, the finale fuses all seven into one conversation blueprint.",
    },
    {
      partNumber: 8,
      episodeId: 'S1_EP8',
      title: 'The Master Frame',
      coreConcept:
        'Whoever defines the frame of an interaction controls the outcome — the seven laws condensed into one mental shield.',
      cliffhanger:
        'Series 2 goes deeper: inside the cognitive traps your own brain uses to sabotage you.',
    },
  ],
};

export const S1_EP1 = series1Data.episodes[0];
