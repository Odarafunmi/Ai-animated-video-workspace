# WORKSHEET 2: SERIALIZED PSYCHOLOGY STORIES, VISUAL METAPHORS & SCENE TIMELINE
**Companion Document to:** `worksheet_1_production_engine.md`  
**Color Palette:** Void Black (`#09090B`), Slate Grey (`#27272A`), Ash Grey (`#D4D4D8`), Electric Purple (`#9333EA`).  
**Format Strategy:** Two complete 8-part serialized psychology arcs. Each episode is ~60–75 seconds (1,800–2,250 frames at 30fps) designed for daily YouTube Shorts/Reels/TikTok drops, ending on a psychological cliffhanger that drives viewers to the next day's part—and compiles seamlessly into two 10-minute flagship YouTube videos.

---

## MASTER AI IMAGE GENERATION STYLE HEADER
Prepend this exact style directive to **every** AI image prompt below so all episodes share one cohesive visual universe:
> **Style Prompt Prefix:** `"Minimalist surreal dark psychology illustration, isolated central object on a pure solid pitch-black #000000 background, dramatic electric purple #9333EA rim lighting and subtle violet glow, matte charcoal grey and obsidian textures, high contrast, hyper-clean editorial vector-3D hybrid style, centered composition, no background clutter, no text --ar 1:1"`

---

## SERIES 1: "THE INVISIBLE ARCHITECTS" (How People Subconsciously Control You)
**Series Premise:** An 8-part investigative breakdown of the hidden psychological triggers used in daily conversations, social hierarchies, and persuasion—and how to reverse them.  
**Visual Motif Family:** Chess pieces, porcelain masks, metronomes, two-way mirrors, puppet strings, keyholes, scales, and neural locks (replacing generic "eyes" with specific psychological metaphors).

### Episode 1 (Part 1/8): The Silence Trap (`S1_EP1`)
* **Voiceover Script (ElevenLabs):**  
  *"Here’s a secret... nobody in power will ever admit. When someone asks you a difficult question... your brain panics to fill the silence. That panic is a leash. Watch what happens when you stop talking... three seconds early. The other person's mind perceives a vacuum—and rushes to fill it with the truth they were hiding. Silence isn't weakness. It is leverage. Tomorrow in Part 2... I’ll show you the exact four words that make anyone reveal their real motive."*
* **Scene-by-Scene Remotion Breakdown (`series1Data.ts` -> `S1_EP1`):**

| Scene ID | Frames (30fps) | `bgTheme` | `watermarkGlyph` | `setupText` | `highlightWord` | `trailingText` | `textAnimation` | `imageFile` & Visual Metaphor | `imageMotion` | `transitionIn` | `playSfx` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `s1_e1_01` | `75` (2.5s) | `void_leather` | `?` | `here's a secret` | `NOBODY` | `in power admits` | `pop_slam` | *None (Pure Kinetic Hook)* | `none` | `hard_cut` | `sub_hit` |
| `s1_e1_02` | `120` (4.0s) | `void_leather` | `NONE` | `your brain panics to fill` | `SILENCE` | — | `split_focus` | `images/series1/ep1_s2.png` *(Cracked porcelain hourglass with glowing purple sand)* | `reveal_from_bottom` | `purple_flash` | `whoosh` |
| `s1_e1_03` | `105` (3.5s) | `slate_shift` | `RINGS` | `that panic is a` | `LEASH` | — | `pop_slam` | `images/series1/ep1_s3.png` *(Metallic silver chain link glowing violet at the center)* | `shake_tension` | `hard_cut` | `sub_hit` |
| `s1_e1_04` | `135` (4.5s) | `void_leather` | `NONE` | `stop talking` | `3 SECONDS` | `early` | `slide_up_mask` | `images/series1/ep1_s4.png` *(Minimalist matte black stopwatch with purple hand)* | `pulse_beat` | `hard_cut` | `tick` |
| `s1_e1_05` | `150` (5.0s) | `void_leather` | `GRID` | `their mind rushes to` | `CONFESS` | `what they hide` | `split_focus` | `images/series1/ep1_s5.png` *(Half-shattered dark grey mask revealing purple light inside)* | `slow_push_in` | `purple_flash` | `sub_hit` |
| `s1_e1_06` | `105` (3.5s) | `ash_invert` | `*` | `silence isn't weakness. it is` | `LEVERAGE` | — | `pop_slam` | *None (High-contrast Ash Grey inversion beat)* | `none` | `hard_cut` | `sub_hit` |
| `s1_e1_07` | `120` (4.0s) | `void_leather` | `?` | `part 2 tomorrow:` | `4 WORDS` | `that expose motives` | `slide_up_mask` | `images/series1/ep1_s7.png` *(Obsidian keyhole emitting a sharp purple beam)* | `float_hover` | `zoom_whip` | `whoosh` |

* **AI Image Prompts for `S1_EP1`:**
  * `ep1_s2.png`: `[Style Prefix] + A minimalist obsidian and matte grey hourglass floating upright, glowing electric purple sand suspended mid-fall inside the glass.`
  * `ep1_s3.png`: `[Style Prefix] + A single heavy matte charcoal steel chain link suspended in darkness, illuminated by a sharp purple rim light.`
  * `ep1_s4.png`: `[Style Prefix] + A sleek dark grey analog stopwatch face with no numbers, a single glowing neon purple second hand pointing straight up.`
  * `ep1_s5.png`: `[Style Prefix] + A smooth dark slate mannequin face split cleanly down the middle, bright violet light spilling out from the hollow crack.`
  * `ep1_s7.png`: `[Style Prefix] + A floating matte black antique keyhole suspended in mid-air with a sharp beam of electric purple light shining through it.`

---

### Episodes 2–8 Narrative & Visual Map (Series 1)

* **Part 2 (`S1_EP2`): The "Labeling" Illusion (Tactical Empathy)**
  * *Core Concept:* When someone is angry or defensive, naming their negative emotion out loud (*"It sounds like you feel..."*) deactivates the amygdala's fight-or-flight response.
  * *Visual Metaphors:* A jagged purple waveform smoothing into a flat calm line; a thorny black rose turning into smooth glass; a heavy iron padlock clicking open.
  * *Cliffhanger to Part 3:* *"Once their guard drops, you have a 10-second window. Tomorrow, I’ll show you how to plant an idea so they think it was theirs."*

* **Part 3 (`S1_EP3`): The Inception Effect (Illusion of Choice)**
  * *Core Concept:* Never give a direct command. Offer two curated options where both paths lead to your desired outcome—triggering the brain's reward center for autonomy.
  * *Visual Metaphors:* Two identical obsidian doors with purple handles; a chess fork where a single purple knight threatens two grey rooks; a compass needle spinning then locking.
  * *Cliffhanger to Part 4:* *"This works in one-on-one conversations. But what happens when an entire room turns against you? That’s Part 4."*

* **Part 4 (`S1_EP4`): The Spotlight Fallacy (Room Control)**
  * *Core Concept:* People overestimate how much others notice their mistakes by 50%, yet subconsciously mirror whoever holds the calmest posture in a room.
  * *Visual Metaphors:* A single purple metronome swinging slowly while grey metronomes swing chaotically; a lone king piece standing still on a tilted chessboard.
  * *Cliffhanger to Part 5:* *"Calmness gives you status—until someone tries to bait your ego. In Part 5, learn the 'Grey Rock' counter-move."*

* **Part 5 (`S1_EP5`): Weaponized Indifference (Ego Starvation)**
  * *Core Concept:* Manipulators feed on emotional spikes (anger or validation). Responding with zero emotional friction starves their dopamine loop and exposes their insecurity.
  * *Visual Metaphors:* A smooth obsidian sphere deflecting sharp purple arrows; a flatline monitor; an unlit matchstick floating in darkness.
  * *Cliffhanger to Part 6:* *"Now you know how to block manipulation. Next, I’ll show you the subtle body language cue that reveals when someone is lying to your face."*

* **Part 6 (`S1_EP6`): The Cognitive Load Tell (Detecting Deception)**
  * *Core Concept:* Lying requires 30% more working memory than telling the truth. Ask an unexpected spatial or reverse-chronological question and watch their micro-pauses freeze.
  * *Visual Metaphors:* Tangled purple neural threads knotted inside a translucent grey skull; a spinning gyroscope wobbling off-axis.
  * *Cliffhanger to Part 7:* *"Spotting a lie is easy once you know where to look. Making someone instantly trust you in 7 seconds is harder—until tomorrow."*

* **Part 7 (`S1_EP7`): The Chameleon Loop (Subconscious Mirroring)**
  * *Core Concept:* Matching someone's breathing pace and vocal tempo—not obvious hand gestures—activates mirror neurons and creates instant subconscious familiarity.
  * *Visual Metaphors:* Two overlapping purple soundwaves locking into unison; a two-way obsidian mirror reflecting a glowing violet silhouette.
  * *Cliffhanger to Part 8:* *"You now hold seven psychological levers. In tomorrow's Series 1 Finale, we combine all seven into one unstoppable conversation blueprint."*

* **Part 8 (`S1_EP8`): The Master Frame (Series 1 Finale)**
  * *Core Concept:* Whoever defines the "frame" (the underlying assumption) of an interaction controls the outcome. Summarizes the 7 laws into a single mental shield.
  * *Visual Metaphors:* Seven glowing purple geometric shards assembling into an impenetrable obsidian crown/shield.
  * *Teaser to Series 2:* *"You’ve mastered how people influence each other. In Series 2, we go deeper—inside the cognitive traps your own brain uses to sabotage you."*

---

## SERIES 2: "GLITCHES IN THE MIND" (Cognitive Biases That Hijack Your Reality)
**Series Premise:** An 8-part deep dive into the hidden bugs in human perception—why smart people make irrational decisions, fall for illusions, and misread reality.  
**Visual Motif Family:** Optical illusions, fractured prisms, crooked scales, blindspots, echo chambers, and labyrinth corridors.

### Episode 1 (Part 1/8): The Anchoring Trap (`S2_EP1`)
* **Voiceover Script (ElevenLabs):**  
  *"Pick a number between one and one hundred... right now. Whatever number you just thought of... is quietly rigging your next decision. Psychologists call this the Anchoring Glitch. The very first piece of information your brain hears—even if it’s completely random—becomes an invisible weight on the scale. Every judgment you make afterward... is measured against that fake anchor. You aren't choosing freely. You're reacting to the first number planted in your head. Tomorrow in Part 2... I’ll show you how your own memory rewrites the past to protect your ego."*
* **Scene-by-Scene Remotion Breakdown (`series2Data.ts` -> `S2_EP1`):**

| Scene ID | Frames (30fps) | `bgTheme` | `watermarkGlyph` | `setupText` | `highlightWord` | `trailingText` | `textAnimation` | `imageFile` & Visual Metaphor | `imageMotion` | `transitionIn` | `playSfx` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `s2_e1_01` | `90` (3.0s) | `void_leather` | `?` | `pick a number between` | `1 & 100` | `right now` | `pop_slam` | *None (Immediate viewer participation hook)* | `none` | `hard_cut` | `tick` |
| `s2_e1_02` | `120` (4.0s) | `void_leather` | `NONE` | `that single number is` | `RIGGING` | `your next choice` | `split_focus` | `images/series2/ep1_s2.png` *(Heavy obsidian ship anchor glowing with violet veins)* | `reveal_from_bottom` | `purple_flash` | `sub_hit` |
| `s2_e1_03` | `120` (4.0s) | `slate_shift` | `GRID` | `psychologists call it the` | `ANCHORING` | `glitch` | `pop_slam` | `images/series2/ep1_s3.png` *(Tilted matte grey balance scale weighed down by a glowing purple cube)* | `slow_push_in` | `hard_cut` | `sub_hit` |
| `s2_e1_04` | `135` (4.5s) | `void_leather` | `RINGS` | `every judgment is measured against a` | `FAKE` | `starting point` | `slide_up_mask` | `images/series2/ep1_s4.png` *(Dark glass prism bending a single white beam into crooked purple rays)* | `float_hover` | `hard_cut` | `whoosh` |
| `s2_e1_05` | `105` (3.5s) | `ash_invert` | `*` | `you aren't choosing freely. you're` | `REACTING` | — | `pop_slam` | *None (High-contrast Ash Grey inversion beat)* | `none` | `hard_cut` | `sub_hit` |
| `s2_e1_06` | `120` (4.0s) | `void_leather` | `?` | `part 2 tomorrow: how your brain` | `REWRITES` | `your memories` | `slide_up_mask` | `images/series2/ep1_s6.png` *(Obsidian cassette tape / neural ribbon dissolving into violet dust)* | `shake_tension` | `zoom_whip` | `whoosh` |

* **AI Image Prompts for `S2_EP1`:**
  * `ep1_s2.png`: `[Style Prefix] + A heavy matte black iron anchor suspended in mid-air, glowing electric purple cracks running along its surface.`
  * `ep1_s3.png`: `[Style Prefix] + A minimalist dark grey balance scale tilted sharply to one side by a small glowing neon purple cube.`
  * `ep1_s4.png`: `[Style Prefix] + A sharp obsidian triangular prism refracting a beam of light into bent electric purple rays.`
  * `ep1_s6.png`: `[Style Prefix] + A geometric dark slate labyrinth cube with one wall dissolving into glowing violet particles.`

---

### Episodes 2–8 Narrative & Visual Map (Series 2)

* **Part 2 (`S2_EP2`): The Hindsight Virus (Memory Rewriting)**
  * *Core Concept:* Every time you recall a memory, your brain doesn't play a video—it rebuilds the file and edits it to match what you believe today.
  * *Visual Metaphors:* A dark glass mirror rearranging its own reflection; puzzle pieces shifting colors from grey to purple.
  * *Cliffhanger to Part 3:* *"If you can't trust your past memories, wait until Part 3—when I show you why you blindly follow crowds even when they're wrong."*

* **Part 3 (`S2_EP3`): The Conformity Glitch (The Asch Effect)**
  * *Core Concept:* Social rejection activates the exact same pain centers in the brain as physical injury, forcing people to deny obvious truth just to fit in.
  * *Visual Metaphors:* Nine identical dark grey pillars leaning left while one glowing purple pillar stands straight.
  * *Cliffhanger to Part 4:* *"Conformity traps you in groups. Tomorrow in Part 4, we expose the trap that keeps you stuck in bad investments, jobs, and relationships."*

* **Part 4 (`S2_EP4`): The Sunk Cost Prison**
  * *Core Concept:* Humans hate losing $100 twice as much as they enjoy winning $100—trapping you in failing paths simply because you already paid the entry price.
  * *Visual Metaphors:* A heavy purple ball-and-chain made of gold/silver coins; a staircase leading down into a glowing violet pit.
  * *Cliffhanger to Part 5:* *"Loss aversion blinds you to bad choices. Next, learn why the more confident someone sounds, the less they usually know."*

* **Part 5 (`S2_EP5`): The Dunning-Kruger Blindspot**
  * *Core Concept:* Incompetence masks itself because the skills needed to produce a right answer are the exact same skills needed to recognize a wrong one.
  * *Visual Metaphors:* A steep dark mountain peak overlooking a deep valley; a magnifying glass focusing on a tiny pebble while missing a giant monolith behind it.
  * *Cliffhanger to Part 6:* *"False confidence is loud. In Part 6, discover the 'Baader-Meinhof' glitch—why your brain suddenly sees a new word or car everywhere."*

* **Part 6 (`S2_EP6`): The Frequency Illusion (Selective Attention)**
  * *Core Concept:* Your brain filters out 99% of sensory data every second; once a concept is tagged as "important," your Reticular Activating System highlights it everywhere.
  * *Visual Metaphors:* A dark radar sweep illuminating hidden purple dots across a pitch-black grid.
  * *Cliffhanger to Part 7:* *"Your brain only shows you what you tell it to look for. Tomorrow, see how 'Confirmation Bias' builds an invisible echo chamber around you."*

* **Part 7 (`S2_EP7`): The Echo Chamber Loop (Confirmation Bias)**
  * *Core Concept:* We don't search for truth—we search for evidence that proves we were right all along, quietly deleting contradictory facts.
  * *Visual Metaphors:* A hollow dark hexagon bouncing a single purple laser beam infinitely inside its own walls.
  * *Cliffhanger to Part 8:* *"You've seen seven glitches inside the human operating system. Tomorrow in the Finale, here is the single habit that patches all of them."*

* **Part 8 (`S2_EP8`): The Metacognition Patch (Series 2 Finale)**
  * *Core Concept:* Stepping outside your own thoughts ("thinking about thinking") breaks automatic bias loops and restores conscious control.
  * *Visual Metaphors:* A glowing purple observer sphere rising above a tangled dark labyrinth to see the clear exit path from above.