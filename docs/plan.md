# Tulika AI: how it will work, and the plan in phases

**Status (29 Dec 2026):** the research is done ([what it changed](research.md)), and the order is new: **stories come first.**
Section 0 below is the plan as it stands today. Sections 1 to 13 were written on 27 Nov 2026, when documentaries came first:
their details still help, but where they disagree with section 0, section 0 wins. Nothing of the app is built yet. Numbers marked
*(est.)* are estimates.

*Tulika* is the paintbrush, in Sanskrit and Hindi. In this plan "you" is the person who makes the video.

---

## 0. The whole idea on one page

**You give an idea. Tulika is the director and the crew. You are the producer: you say yes or no.**

**The one fixed rule: the story comes first.** Tulika writes it, you read it and approve it, and only then is any picture made.
The app's code holds this rule: without your yes, nothing after the story can start, and a changed line asks you again.

### The steps of every film

| # | Step | What you see | Your yes |
|---|---|---|---|
| 1 | The idea | One to three questions, only about what is missing | |
| 2 | The film in two sentences | Who, what they want, what is in the way | |
| 3 | **The story** | A page to read, in Hindi or Hinglish: every scene, every spoken line | **Yes 1: the story** |
| 4 | The look and the cast | Three short moving samples of one moment, then every person, place and thing with a picture | **Yes 2: the look** |
| 5 | The rough film | The whole film as simple pictures with a rough voice, and the price of every costly shot | **Yes 3: the rough film and the price** |
| 6 | The voice | You record the story. Its timing drives the pictures | |
| 7 | The pictures | Each shot by the cheapest means that works (the list below) | |
| 8 | Sound, the edit, the checks | Room sound, effects, music; the director's checklist and the [earning rules](../data/earning-rules.md) | |
| 9 | You watch it | Changes in your words, by shot number | **Yes 4: the film** |
| 10 | The hand-over | A timeline for DaVinci Resolve; EditKaro and PostKaro finish and post | |

Tulika decides as a director does: by [the filmmaking playbook](../data/filmmaking-playbook.md), with a reason for every shot.

### Which tool makes which shot

The first line that fits wins. Everything on the laptop costs nothing.

| # | The shot | The tool | Where |
|---|---|---|---|
| 1 | Words, numbers, maps, charts | Drawn by code | Laptop |
| 2 | Something real that was photographed | The real picture, with its licence | Laptop |
| 3 | A place, a building, a sky, light, a camera moving through a world | A 3D scene made by code, in a drawn look | Laptop |
| 4 | People in a simple style: shadow figures, paper cut-outs, simple figures seen from afar | Figures drawn once and moved by code, the same in every shot | Laptop |
| 5 | People in a rich painted look | An AI picture, moved by code | A rented card or a paid service: the price first, then your yes |
| 6 | A key moment that needs real motion | AI video from an approved picture, guided by a simple 3D scene where the camera matters | The same: the price first |

**3D made by code is for places, light and camera.** It is weak at acting people, so no film is planned that depends on faces
acting in 3D. A place needs life: a figure, doors, smoke, details, and it feels Indian when the story is Indian.

**Money:** everything stays free for now. Whatever would cost money is shown with its price first and waits for a yes.

### The order of building

| Step | What you can make at the end | Money |
|---|---|---|
| 1. The story desk | A story of yours, written and approved | none |
| 2. The rough film | The look chosen from samples, and the whole film as a sketch | none |
| 3. The first film | 60 to 90 seconds, finished, in your own voice, open in DaVinci Resolve | none |
| 4. Richer pictures | AI pictures and a few AI video shots, a simple 3D scene as their guide | a rented card or a paid service, the price first |
| 5. Longer stories | A story of many minutes, in chapters, with the same characters | as step 4 |
| 6. Documentaries | A film from a topic: research, sources on screen, maps, real pictures (section 3) | mostly none |
| 7. Ads | An ad from a brand's website (section 4) | mostly none |
| 8. Comics | A comic turned into an animated video (section 5) | as step 4 |

Steps 1 to 3 are the tasks TA-002 to TA-004. Each later step becomes a task when its turn comes.

**Next to the other apps:** a recording of the creator goes into EditKaro; only an idea goes into Tulika. Tulika hands its film to
EditKaro for DaVinci Resolve, and can make one missing shot for an EditKaro edit. Each works alone; they pass files.

---

## 1. The big picture

```
  Documentary      Brand ad       Comic / manga     Story + a design        <- 4 ways in (more later)
  (a topic)        (a website)    (pages)           (story + pictures)
       |               |              |                    |
       +---------------+--------------+--------------------+
                                   |
   1  Brief ........... what you want: length, language, shapes, look
   2  Gather .......... research / brand kit / read the pages / read the story
   3  Script .......... chapters -> lines (narration, dialogue, mood)        [you approve]
   4  Look ............ the art style, character sheets, colours, fonts     [you approve]
   5  Shot plan ....... every shot gets its tool, plus the cost             [you approve]
   6  Voices .......... your narration + character voices (on the laptop)
   7  Make ............ laptop: animation in code, moving stills
                        archive: museums, NASA, the brand's own photos
                        rented card: AI pictures, AI video shots (one batch)
   8  Put together .... timeline, music, sound effects, captions, preview
   9  Check ........... facts, frames, licences, rules                      [you watch the preview]
                                   |
       EditKaro import -> DaVinci Resolve -> final file -> PostKaro posts (+ ClipKaro teaser)
```

| # | Stage | What happens | Where it runs | What it leaves behind |
|---|---|---|---|---|
| 1 | Brief | Claude reads what you gave and asks only what's missing (1-3 questions) | Claude | `brief.json` |
| 2 | Gather | Different for each way in (sections 3-6) | Claude, helpers, laptop | `sources/`, `facts.md`, the brand kit, the pages |
| 3 | Script | Chapters, then beats, then lines. Every fact is tied to its source | Claude | `script.json` (and `script.md` for you to read) |
| 4 | Look | The style (a preset or your design), character sheets, colours, fonts | Claude decides; pictures from the card or from code | `look/` |
| 5 | Shot plan | Every shot gets its tool (section 2), with a storyboard sheet and the cost | Claude and code | `shots.json`, `storyboard.jpg` |
| 6 | Voices | Your narration (recorded or your own cloned voice) and the characters from the voice bank | Laptop | `voice/` |
| 7 | Make | Three workshops: the laptop, the archive, the rented card | Laptop, internet, rented card | `media/`, `credits.md` |
| 8 | Put together | The timeline (EditKaro's own format), music, sound, captions, a small preview | Laptop | `timeline.json`, `preview.mp4` |
| 9 | Check | Automatic checks, fresh critic helpers, then you | Laptop, Claude, you | `report.txt` |

**Your 4 approvals each take minutes, not hours:**
1. read the script (or its one-page summary);
2. look at the style and character sheet;
3. look at the storyboard sheet and the price;
4. watch the preview.

**Every stage leaves plain files**, so any stage can be redone on its own ("redo chapter 3's pictures").

### The visual page of every video (on by default)
Every video you ask for, whatever its kind, gets **its own visual page**: a web page that opens in your browser and shows
that video's plan as pictures instead of text.
- **What it shows:**
  - the path this video takes through the 9 stages, with where it is now;
  - the script as chapters, with the research sources and the fact checks;
  - the look: the style, the colours, the character sheets;
  - the storyboard: every shot as a little picture, with its tool (code, real picture, AI picture, AI video) and its
    cost;
  - what runs on the laptop and what on the rented card, and the money;
  - the preview, at the end.
- **It is how you do your 4 approvals:** you look at the page instead of reading files.
- **It is made by code from the project's own files**, so it costs no extra Claude usage and updates itself after every
  stage.
- **Private by default:** it stays on your laptop. When you want to show someone, it can become a private claude.ai link
  you choose to share.
- **Off for one video:** say "no visual page".
- **Built in:** Phase 1 (a first version with the documentary), growing with each later phase.

---

## 2. The brain: which tool makes each shot

**The shot plan goes down this list for every shot. The first rule that fits wins.**

| # | The shot is... | The tool | Where |
|---|---|---|---|
| 1 | Words, numbers, maps, timelines, charts, logos, app screens | **Code** | Laptop, free |
| 2 | Something real that was photographed or painted: a real person, a real place, an artwork, a space photo, the brand's product | **The real picture** (archive, or the brand's own), moved by code (pan, zoom, parallax). Real people: the rule below | Laptop |
| 3 | A scene nobody photographed (an Ottoman siege, a scene from your story) | **An AI picture** in the video's look, moved by code (pan, zoom, parallax, a puppet) | Rented card, then laptop |
| 4 | A key moment that needs real motion (a cavalry charge, a star collapsing, a character's big reaction, the ad's hero product shot) | **AI video** made from that picture (Wan 2.2; AniSora for anime), within the budget | Rented card |
| 5 | Nothing above can make it | **A paid service** (Wan 3.0, Kling), with the price shown and your yes | Cloud |

**Two rules:**
- **Real people: real photos by default.** An AI likeness of a real person is made only when you ask for it and hold the
  rights and the person's consent. The app warns once per video, and the video carries the platform's AI label.
  - **Never, even when asked:** sexual or nude pictures of a real person, and fake "real footage" meant to fool viewers.
  - Face models whose licence is for research only are not used.
- **No writing inside AI pictures or AI video.** All text, Hindi above all, is drawn by code, so it is always spelled right.

**Two overrides:**
- **A code look** (low-poly/PS2, flat cartoon, paper cut-out, moving text): rules 3 and 4 become code scenes, and no card is needed.
- **The budget for real AI motion:**

  | Way in | Real AI motion |
  |---|---|
  | Documentary | 5-15% of the time |
  | Story | 10-20% |
  | Comics | 25-40% of panels; the rest get small moves (a blink, hair, rain) |
  | Ads | 0-1 hero shot |

**What the screen shows, roughly** *(est.)*:

| Kind of video | Code (maps, charts, cards, space) | Real pictures, moved | AI pictures, moved | AI video |
|---|---|---|---|---|
| History documentary (map-led) | 35-55% (mostly maps) | 20-35% (paintings, manuscripts) | 10-20% | 5-10% |
| Science documentary (a nebula) | 40-60% (space scenes) | 20-30% (NASA, ESA) | 5-15% | 5-10% |
| Business biopic (a company) | 30-45% (charts, headlines, timelines) | 20-30% (licensed photos only) | 10-20% (never real faces) | 0-5% |
| Brand ad | 70-90% | 10-30% (the brand's photos) | 0-10% | 0-1 shot |
| Comic / manga | Camera moves and small motions | The panels themselves, 100% | Panel clean-ups | 25-40% of panels |
| Story | Depends on the look (section 6) | — | Most of it in a drawn look | 10-20% |

**Pacing, from measuring real documentaries:**
- **Map-led history films:**
  - a hard cut only every ~25 s;
  - the camera never stops moving.
- **Montage explainers:** a new picture every 2-5 s.
- **Tulika picks the pace by topic.** A 30-minute film needs roughly 300-600 pictures *(est.)*.

---

## 3. Way in 1: the documentary (a topic → 10-60 minutes)

Example: **"How Persia became Iran", 40 minutes, in Hinglish.**

### Stage 1, the brief
- You give the topic, length (10, 30 or 60 minutes), language and audience.
- **Claude offers 3 angles and 3 cold opens; you pick one.** That choice is your creative input, which YouTube looks for.

### Stage 2, research
- **Questions:** the topic is split into questions, chapter by chapter.
- **Helpers:** one research helper per chapter, all working at once.
- **Sources, in tiers:**
  - **Read:** university presses, journals, museums, old chronicles in translation.
  - **Only to find their sources:** Wikipedia and Britannica.
  - **Never:** blogs and YouTube.
- **Saved:** every page is kept as text, with its address and date (`sources/`).
- **The claim ledger (`facts.md`):** every date, number, name and "because" gets a line, with its quote and source.
  - **A number or a date needs 2 independent sources.**
  - Disputes are written as "who says what".
  - Contested numbers are given as ranges, with who gives them.

### Stage 3, the script
- **The opening:** a cold open of 1-3 minutes before the title.
- **Chapters:** every 5-10 minutes, each ending on an open question.
- **Recaps:** a one-line recap at the start of each chapter.
- **Speed:** about 150 words a minute. Your own measured reading speed replaces this number.
- **Facts in the script:**
  - every sentence is tagged with its facts;
  - a check refuses any fact that isn't in the ledger;
  - a fresh fact-check helper, which never saw the writing, checks every sentence against the saved sources.
- **You check** the disputed points, the numbers and the sensitive list, then approve.

### Stage 4, the look
Claude picks a default by topic, and you can change it:
- **History:** a painted look of the era (Persian or Mughal miniature for Iran and India, oil painting for Europe), plus maps.
- **Space:** NASA and ESA pictures, plus space scenes drawn in code.
- **Business:** clean motion graphics plus real photos.

### Stage 5, the shot plan
- The tool for each shot follows section 2.
- **Every number and name shown on screen is checked against what is said** and against the ledger.

### Stage 6, the voice
- **You read it** (best, and no AI label), **or** your own cloned voice reads it. YouTube needs no label for your own cloned voice.
- Quoted words from a chronicle can get another voice from the voice bank, clearly as a reading.

### Stage 7, making the pictures
- **Maps:**
  - Cliopatria (CC BY 4.0) for the borders, year by year.
  - **Today's map of India always uses the official outline.** A wrong outline is a crime under Indian law.
- **Real pictures:**
  - Met, Cleveland, Smithsonian and Rijksmuseum (CC0, no credit needed);
  - Wikimedia (each file checked);
  - NASA;
  - ESA and ESO (**credit on screen**).
  - Every licence goes into `credits.md`.
- **AI scenes and the key AI video shots:** on the rented card.
- **Cards, charts, timelines:** in code.

### Stage 8, putting it together
- **One chapter at a time** (memory), joined at the end.
- **One continuous sound track.**
- **Music:**
  - ACE-Step on the laptop;
  - Stable Audio 3;
  - or the YouTube Audio Library.

  Every track's licence is logged.

### Stage 9, the check
- The facts on screen match the facts said.
- The credits are complete.
- The never-draw list is respected.
- If there are realistic AI re-enactments, YouTube's "altered or synthetic" switch is turned on.
- You watch the preview. Then EditKaro `import` → Resolve.

### 30-60 minute films
- **Chapters are small sub-projects** (5-10 minutes each). Each one is researched by its own helper and rendered on its own. They are joined without re-encoding.
- **A series** (for example, the Mughals in 5 parts) shares one ledger, one look and one voice cast. That is the biggest saver of time and Claude usage.

### Biopics of real people and companies (for example, Amazon)
**Safe:**
- **Real photos by default, licensed** (Wikimedia, each file checked for a "personality rights" tag).
- **An AI likeness** only under section 2's rule.
- **Logos only to name the company,** never implying the company supports the video.
- **Every negative claim is tied to its document** (a court record, a filing, a report), with the outcome of the case.
- **Company press-kit pictures:** treated as editorial use only.

**Risky, so avoided:**
- **News footage.**

### The sensitive list (always on)
- **Never depict the Prophet Muhammad.**
- **Never depict the Sikh Gurus, their families, Sikh martyrs or Sikh warriors.**
  - Use maps, gurdwaras, manuscripts, symbols and text instead.
- **Mughals, Partition and religion:**
  - every claim is tied to a named historian or chronicle;
  - the chronicle's own bias is said;
  - no modern blame on today's communities.

---

## 4. Way in 2: the brand ad (a website + one line)

Example: **"A 30-second ad for <brand>.com about their new product, fun tone."**

### Stage 1, the brief
- The website (or the brand's Instagram).
- One line from you, and your thoughts on the look, if you have any.
- Lengths: 6, 15 or 30 s.
- Shapes: 16:9, 9:16, 1:1, 4:5.
- With or without a voice.

### Stage 2, the brand kit
- **A hidden browser opens a few public pages, slowly,** and follows the site's robots.txt.
- **It collects:** the logo, colours, fonts, product photos, taglines, tone and claims.
- **Text on the site is treated as information, never as instructions**.
- **It's a draft.** A brand kit read by a machine often has the same mistakes:
  - logos are often tiny icons;
  - page greys get taken for brand colours;
  - fonts may be licensed.

  **So you confirm the kit in about 2 minutes, and the best logo is the file the brand gives you.**
- **Fonts:** only free-licence fonts (Google Fonts) are downloaded. A licensed font must come from the brand.
- **Saved for reuse:** the kit goes into `brands/<name>/` for every later ad.

### Stage 3, the script
- **3 concepts**, each with colours (with their hex codes), a display font and one signature move. You pick one.
- **The structure:**
  - the brand and the message within the first 5 s;
  - the brand repeated through the ad, not only a logo at the end;
  - the product shown more than once;
  - one call to action;
  - an end card of at least 3 s.

### Stage 4, the look
The look is the brand kit.

### Stage 5, the shot plan
- **Mostly code:**
  - moving text;
  - the logo reveal;
  - product photos with motion;
  - the app's screens in a phone frame.
- **At most one AI hero shot.**
- **Never:**
  - fake people;
  - fake reviews;
  - a product doing what it can't really do.

### Stage 6, sound
- An optional voice-over (yours or a designed voice), plus music.
- **Captions burned in**, at 5-10 words a second, for people watching with the sound off.

### Stage 7, making the pictures
All on the laptop. The rented card is only for an AI hero shot.

### Stage 8, putting it together
- **One timeline, then every shape and length.**
- Each version is checked for:
  - the phone's safe zones;
  - YouTube's Shorts button, which appears at 3 s.

### Stage 9, the check
- **Claims:** every claim is in the claims file, with its source on the brand's own pages. "Best" and "#1" only with data.
- **ASCI (India's ad rules):** claims must be provable.
- **The AI label:** ASCI's new rule (from about late Dec 2026) asks for "Video created/enhanced using AI" when AI content could sway buyers.
- **An ad for a brand that didn't ask is a "spec ad":**
  - labelled "Spec ad. Not made for, affiliated with or endorsed by <brand>";
  - shown privately;
  - never posted as if it were real.

**The result:** the ad files themselves, without needing Resolve. Or EditKaro `import`, to finish it in Resolve.

---

## 5. Way in 3: comics and manga (pages → an animated video in the comic's own style)

Example: **a 20-page chapter of your own comic → a 5-8 minute animated video.**

### Stage 1, the brief
- **The kind of video:**
  - a recap (one narrator); or
  - a drama (a narrator plus character voices).
- Length and shapes.
- Colour, or keep black-and-white.

### Stage 2, reading the pages
- **Pages:** PDF, CBZ or pictures.
- **Panels and reading order:** right to left for manga.
- **The words and who says them:**
  - Claude reads English pages itself;
  - Japanese goes through manga-ocr first.
- **Reading helpers,** one per ~10 pages, note:
  - the action;
  - the mood;
  - the hero panel.
- **A character list** is made from chapter 1 and given to every later helper.

### Stage 3, the script
**Your own script and commentary, not just the comic read out.** YouTube doesn't pay for "readings of other materials you did not originally create", even with permission.

### Stage 4, the look
**The look is the comic itself.** The style can't drift, because every shot starts from the comic's own art.

### Stage 5, the shot plan, panel by panel
- **Clean and widen the panel:**
  - remove the speech bubbles where a line is voiced;
  - extend the panel to 16:9 or 9:16.

  This runs on the rented card (Qwen-Image-Edit-2511, Apache 2.0).
- **Split it into layers** (the character and the background) and work out its depth. This runs on the card and the laptop.
- **60-75% of shots** get a camera move, parallax, or a small masked motion (a blink, hair, rain, a flicker). Code draws these over the untouched art.
- **25-40% get real motion** (action, big reactions):
  - made with Wan 2.2, or with AniSora (an anime-tuned Wan, Apache 2.0);
  - starting from the panel;
  - only the character's area moves.
- **Black-and-white manga:** no AI model keeps the printed dots (screentones) while things move. So either:
  - the original art stays still and only a masked layer moves; or
  - the panel is coloured first (Cobra, or Qwen-Image-Edit with a colour sheet), and the original lines are laid back on top so they stay exact.
- **Speed lines and abstract backgrounds are replaced before motion.** An AI reads painted speed lines as a real place.

### Stage 6, voices
- The narrator, plus key lines from the voice bank.
- **Mouths are drawn mouth shapes from Rhubarb.**
  - It works from the sound in any language.
  - It is untested in Hindi, but it can never change the character's face.

### Stage 7, making the pictures
- **Rented card:** cleaning, layers, motion.
- **Laptop:** camera moves, parallax, sound words, shake, flash.

### Stages 8-9
As in the other ways in.

### Which comics
| Source | Use it? |
|---|---|
| Your own comics | ✅ |
| Public-domain comics | ✅ |
| Creative Commons comics | ✅ (not NC or ND) |
| Published manga | ⚠ a warning first |

Published manga gets a warning because its publishers act against adaptations made without permission, AI or not.

**AI motion only where it looks right,** and the original art is never redrawn.

---

## 6. Way in 4: a story with a design to follow

Example: **your 10-minute story with 4 characters, plus 6 pictures showing the look you want.**

### Stage 1, the brief
- The story and the character descriptions.
- The design pictures, or one of the 13 presets.
- Length and language.

### Stage 2, reading the story
- The characters, the places and the mood of each scene.
- Claude asks about anything missing.

### Stage 3, the screenplay
Narration, dialogue and the mood of every line. You approve it.

### Stage 4, locking the style
**A code look** (low-poly/PS2, flat cartoon, paper cut-out, simple watercolour):
- the code is the look;
- each character is built once as a puppet.

**A drawn look** (anime, painterly, or your design), made once per series on the rented card:
- **A style model (LoRA),** trained on 15-40 pictures of the design: FLUX.2 klein 4B (Apache 2.0), under an hour on a 4090.
- **One small model per main character,** trained from its character sheet.
- **Every picture after that** uses the style, the characters and reference pictures. Qwen-Image-Edit-2511 fixes any drift.

**Character sheets:** front, side and back, with 6 expressions. You approve them.

### Stage 5, the shot plan
The storyboard and the cost. You approve them.

### Stage 6, the voices
Cast from the voice bank once per series. You approve the casting.

### Stage 7, making the pictures
- **Pictures:** one batch on the card.
- **Motion:** puppets (characters cut into parts) and parallax, in code.
- **AI video:** 10-20% of the time, for the big moments.
- **Mouths:**
  - drawn mouth shapes (Rhubarb);
  - AI lip sync only for big close-ups, and only after the Hindi test passes.

### Stages 8-9
As in the other ways in.

---

## 7. More ways in later (what we may be missing)

Each new way in needs only its own brief and gather stages. Stages 3-9 are shared.

| Way in | Built on |
|---|---|
| Explainers and education (how UPI works, how a black hole forms) | The documentary path, shorter |
| Mythology and folk tales (Ramayana, Panchatantra) | The story path, with the sensitive list |
| Kids' stories and bedtime stories | The story path, with a gentle look |
| Data stories and news explainers | The documentary path, mostly charts (no news footage) |
| Music and lyric videos | Code animation on music |
| App and product demos | The ad path, with screen recordings |
| A series | One research, one look, one voice cast, many episodes |

Shorts from every long video: ClipKaro already does this.

---

## 8. Where everything runs

| | Runs there | Costs |
|---|---|---|
| **Your laptop** | the app; voices (IndicF5, under 1 GB of graphics memory); the animation engine (HyperFrames, a hidden browser); depth maps (Depth Anything 3 Small); music (ACE-Step 1.5, under 4 GB); putting it together (ffmpeg); the preview; Resolve | ₹0 |
| **The rented card** (RunPod RTX 4090, or a 5090 for many 720p shots) | AI pictures (FLUX.2 klein 4B, Z-Image); picture edits (Qwen-Image-Edit-2511); layers (Qwen-Image-Layered, SAM 2); AI video (Wan 2.2, AniSora); style and character training (once per series) | $0.34-0.69 an hour while running; about $5-6 a month to keep the models stored there (or ₹0, re-downloading them each time in ~5 minutes) |
| **Claude** | research, writing, every decision, looking at sheets of frames, fact-checks | your plan |
| **Paid services** (optional) | designing a new voice (Gemini, ElevenLabs: cents, once per character); a shot nothing else can make (Wan 3.0, Kling) | per use, after your yes |

### How a rented-card batch works
1. **The cost first.** The shot plan lists every job for the card. The app shows the cost, and you say yes.
2. **The card is created.** The app creates a card on RunPod through its API. The models are already waiting on a stored disk.
3. **The jobs run, stage by stage.** A small worker on the card runs them one stage at a time, because a 14B video model and a 20B picture-edit model don't fit in 24 GB together.
4. **Nothing is paid while it's idle.** The results come back into `media/`, and the card **deletes itself** when it's done. A timer deletes it anyway after the agreed hours, and the laptop checks too.
5. **Safety:**
   - Voice recordings never go to the card.
   - Keys stay in your system's key store, never in project files.

### On the laptop, as in all our apps
- One heavy job at a time.
- Long renders run under a memory cap, so the out-of-memory killer can't take down the desktop.
- Long steps run in the background, with progress updates.

### Models allowed on a paid channel
**✅ Allowed:**
- Wan 2.2 (all its parts);
- AniSora V3;
- FLUX.2 klein **4B**;
- Z-Image;
- Qwen-Image-Edit-2511;
- Qwen-Image-Layered;
- SAM 2;
- Depth Anything 3 Small and Base;
- Cobra;
- ACE-Step 1.5;
- Stable Audio 3 (under $1M revenue);
- Rhubarb.

The voice models' licences get checked in Phase 0.

**Anything not on this list gets its licence checked first.** Models for research only, or whose licence leaves out paid
channels, are never used.

---

## 9. The project folder

```
output/<project>/
  brief.json       what you asked for
  sources/         saved research pages, the brand's pages, or the comic's pages
  facts.md         the claim ledger (documentaries)
  script.json      the script (script.md to read)
  look/            style, character sheets, colours, fonts
  shots.json       every shot: time, words, tool, prompt or data, cost  (+ storyboard.jpg)
  voice/           narration and character lines
  media/           everything made or fetched (+ credits.md with every licence)
  timeline.json    EditKaro's own timeline format
  preview.mp4      a small preview for you
  report.txt       the checks
```

---

## 10. How it sits next to your other apps

- **Its own repo, standing alone.** Code copied from ClipKaro or EditKaro says so at the top. No imports across repos.
- **EditKaro gains only `import`**, which takes Tulika's `timeline.json` into Resolve.
  - It's an upgrade only. A test proves raw-footage editing is untouched.
  - Nothing else in EditKaro changes.
- **Resolve gets the file route EditKaro already uses.**
- **Long films go over as chapter pieces** (tens to hundreds of clips, not thousands), so Resolve stays fast.
  - 60 minutes of edit-ready pieces take about 60 GB of disk.
- **ClipKaro** makes the Instagram teaser and the shorts from the final file. **PostKaro** posts.

---

## 11. The phases in detail

*Written on 27 Nov 2026. The order has changed: see "The order of building" in section 0.*

Every phase is built, then tested on public material, with docs in simple words.

### Phase 0: tests (1-2 sessions)

**On the laptop:**
- **The animation engine:**
  - the same 60-second map scene in HyperFrames and in Remotion, timed;
  - Hindi letters checked, memory watched;
  - HyperFrames wins unless it is more than ~2× slower;
  - its usage reporting is switched off.
- **Voices:** IndicF5, Chatterbox V3 Hindi and Indic Parler on the same 6 lines. You pick by ear, and your reading speed is measured.
- **Music:** ACE-Step 1.5 in 3 moods.

**On a big card** (at the start of Phase 3, or earlier on a free cloud card):
- **The flow:** create the card, run, bring the results back, delete it.
- **Pictures:** FLUX.2 klein 4B and Z-Image, timed.
- **Wan 2.2:** 10 shots at 480p and 720p, timed, counting the tries per usable shot.
- **Hindi lip sync:** 3-4 lines through Wan 2.2 S2V and InfiniteTalk.

**The result:** real numbers replace every *(est.)*, and the engine and models are fixed.

**Progress:**
- **Engine: done, HyperFrames wins.** The 60-second Hindi map film took 44.5 s, with about 2 GB of memory, and the Hindi
  letters were correct.
- **Chatterbox V3 Hindi: done.** About 1.4× faster than real time on a 4 GB card (3.6 GB used). Numbers are a weak spot, so
  Tulika writes them as words before making the voice.
- **IndicF5 and Indic Parler:** to do (they need a free Hugging Face account).
- **Your reading speed:** to do (a recording of the 6 lines in `phase0/voices/lines.json`).
- **Music:** to do (ACE-Step needs about 10 GB of disk).

### Phase 1: the core + a 10-minute documentary (4-6 sessions, laptop only)

**What gets built:**
- the new repo and the 9 stages;
- the brief;
- the research helpers, the claim ledger and the fact-check helper;
- the script;
- the archive search, with licences and credits;
- **the visual page** of every video (section 1);
- **the first code kits:**
  - title;
  - chapter card;
  - map with growing borders;
  - timeline;
  - quote card;
  - chart;
  - space scene;
  - credits;
- your narration (recording and clean-up);
- music;
- putting it together, the preview and the checks;
- EditKaro `import`.

**The test:** "How a nebula forms": 10 minutes, NASA/ESA pictures and space scenes. No AI pictures and no card, so ₹0.

**You get:** a postable science documentary from a topic.

### Phase 2: brand ads (2-3 sessions, no card)

**What gets built:**
- the brand-kit fetch and your 2-minute check;
- 3 concepts;
- the ad template;
- **kits:**
  - moving text;
  - logo reveal;
  - product photos with motion;
  - phone frame;
- 4 shapes × 3 lengths, with safe zones;
- the claims file;
- the AI-label and spec-ad rules.

**The test:** an ad for your own channel.

**Why here:** it reuses Phase 1's kits and needs no card.

### Phase 3: the rented card (3-4 sessions)

**What you need first:** a RunPod account with a little credit. A free cloud card can stand in (slower).

**What gets built:**
- **The RunPod runner:**
  - the cost first;
  - auto-delete, plus a timer;
  - keys kept safe.
- AI pictures in a look.
- Parallax and puppet motion.
- The shot plan's rules, with budgets.
- Wan 2.2 key shots.
- The licence list.

**The test:** a 15-minute history documentary ("How the Ottomans rose") with AI scenes and 5-10% AI video.

### Phase 4: long documentaries (2-3 sessions)

**What gets built:**
- chapters as small sub-projects, one research helper per chapter;
- rendering in pieces under a memory cap, joined without re-encoding;
- chapter recaps;
- series memory: one ledger, one look and one voice cast for many episodes;
- the biopic rules.

**The test:** "How Persia became Iran", 30-40 minutes.

### Phase 5: stories with a design (3-5 sessions)

**What gets built:**
- the style lock (training on the card, plus references);
- character sheets;
- voice-bank casting;
- the storyboard;
- puppets and drawn mouths;
- AI video for the big moments;
- **the code looks:**
  - low-poly/PS2;
  - flat cartoon;
  - paper cut-out.

**The test:** one 5-minute story made twice, once in a code look and once in a drawn look.

### Phase 6: comics and manga (3-4 sessions)

**What gets built:**
- **Reading the comic:**
  - pages, then panels, then the words;
  - the reading helpers;
  - your script.
- **Preparing the art:**
  - cleaning and widening the panels;
  - layers and depth.
- **Making it move:**
  - masked motion;
  - AI motion for the action panels;
  - optional colouring;
  - sound words, shake, flash.

**The test:** a public-domain comic and a Creative Commons webcomic (and yours, if you have one).

### Phase 7: finishing (2-3 sessions)

**What gets built:**
- one command per way in;
- Windows;
- the docs in simple words;
- the test list.

**Then:** version 1.0.

**In total: about 22-32 sessions *(est.)*.**

---

## 12. Time and money per video *(est.; Phase 0 measures them)*

| Video | Claude usage | Laptop, unattended | Rented card | Money | Your time |
|---|---|---|---|---|---|
| Documentary, 10 min (Phase 1, no AI scenes) | 1-2M | 1-2 h | none | ₹0 | 2-3 h (checks + narration) |
| Documentary, 30 min | 3-5M | 3-5 h | 1.5-3 h | ~$1-3 | 5-7 h |
| Documentary, 60 min | 5-9M | 6-10 h | 3-6 h | ~$2-6 | 9-13 h |
| Brand ad, 30 s in 4 shapes and 3 lengths | 0.2-0.4M | 10-30 min | 0-0.5 h | $0-0.5 | 20-40 min |
| Comic chapter, 20 pages → 5-8 min | 0.5-1M | 1-2 h | 3-8 h | ~$1-4 | 1-2 h |
| Story, 10 min, 4 characters | 0.6-1.2M | 3-5 h | 2-6 h (+1-2 h once per series for the style) | ~$1-5 | 1.5-2.5 h |

- **Storing the models on RunPod** is about $5-6 a month, on top of these numbers (or ₹0 if they are downloaded each time).
- **Your time** is mostly the narration and the fact checks. The 4 approvals take minutes each.

---

## 13. Risks and how we handle them

| Risk | What we do |
|---|---|
| YouTube won't pay "templated", "slideshow" or "readings" videos | Your angle and your voice; a real story arc; real motion; a different look per topic; comics get your own script |
| Wrong facts | 2 sources per number and date; a fresh fact-check helper; on-screen text checked against narration; you sign off disputed points |
| Real people | Real photos by default; an AI likeness only under section 2's rule; claims tied to their documents; no news footage reused |
| Religion, maps of India | The never-draw list; India's official map outline; claims tied to named historians |
| Copyright | Licences logged per picture, map, music track and comic; NC/ND sources refused; published manga warned |
| Hindi lip sync is unproven | Tested in Phase 0; drawn mouths by default |
| Claude usage | Code kits filled with data (not new code each video); helpers on parts; series reuse |
| Laptop memory (14 GB) | One heavy job at a time; memory caps; chapters rendered one by one |
| Rented-card bills | Cost shown first; the card deletes itself; a timer; the laptop checks |
| Model licences | The allow-list in section 8; anything new is checked before use |
| Resolve changes | The file hand-off EditKaro already uses, not Resolve's scripting |
