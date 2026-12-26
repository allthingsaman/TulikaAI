# AI filmmaking: how films are really made with AI today

Researched on 26 Dec 2026 (task TA-001, part 3a). This page explains, in simple words, how people who finish
AI films work, where the work breaks, and what can run on a small laptop, on a rented graphics card, or on a
paid service. It names open models and the places that run them, because Tulika may use them. It names no
film-maker, channel or product: "one film-maker" stands for a real, documented case, and the tags like [S1]
point to "Sources" at the end. `(est.)` marks our own estimate.

Prices and models change every few weeks. Every number here was read on 26 Dec 2026.

## The short answer

- **Nobody who finishes a film goes from text straight to video.** They write the story, fix the look, draw
  the characters once, approve one still picture per shot, and only then make that picture move. [S1] [S2]
- **It breaks in five places:** faces change between shots, lips and feelings are weak, the camera ignores
  what it is told, about three takes are needed for every shot that is kept, and a tool can disappear in the
  middle of a film. [S1] [S3] [S4] [S5]
- **A small laptop (a 4 GB graphics card, 14 GB of memory) can do a lot:** drawings moved by code, motion
  comics, voices, simple mouth movement, music, sound effects, sharpening. It cannot make useful AI video.
- **A rented graphics card costs little:** about 7 US cents to 1.30 dollars for one finished minute (est.),
  depending on how much of the minute is AI video.
- **Paid video models are easy but cost more:** about 4 to 58 dollars for a finished minute that is all AI
  video (est., at three takes a shot).
- **Hindi is the least tested part.** There is no published test of Hindi lip sync for any model, and the
  small free Hindi voices have almost no independent tests. Listen before you trust.

## The recipe, step by step

| Step | What you make | What you approve |
|---|---|---|
| 1. Idea and script | A short script and a list of scenes. For 3 minutes: about 15 to 20 scenes of 5 to 8 seconds | The story |
| 2. The look | A handful of pictures in one style | One look for the whole film |
| 3. Character sheets | Each character from the front, side and back, with a few faces, on a plain background. Also any object seen again and again | Each character |
| 4. Places | One empty picture of each place | Each place |
| 5. Storyboard | One rough frame per shot, in order | The order and the framing |
| 6. Key pictures | The real first frame of each shot, made from the sheets and the place picture | Every picture |
| 7. Picture to video | Three or four takes of each shot, 5 to 15 seconds long | The best take |
| 8. Voices | The voice lines first. The length of a shot comes from its line | How it sounds |
| 9. Sound | Music, background sound, effects | The mix |
| 10. Edit | Cut to the voice, repair small faults by hand, colour, sharpen | The film |

Why this order works:

- **Pictures are cheap and video is costly.** A wrong picture costs cents and seconds. A wrong video shot
  costs many times more. So every decision that can be made on a still picture is made there.
- **The picture carries the character and the style into the video.** The video model only adds movement.
- **The voice sets the length.** One home film-maker first made every clip the same length. Short lines left
  the picture hanging after the voice stopped, and long lines were cut off. Taking the length from the voice
  fixed it. [S6]

A film team at a large research lab, working with trained animators, went one step further. They drew
storyboards and character art by hand, taught the picture and video models their own art, animated the
movement roughly in normal animation programs, and let the model repaint that rough movement in the final
look. They wrote: "none of our final shots were created in a single 'one-click' generation." [S1]

## Where it breaks

**1. The face changes between shots.** A two-person team that made a full-length feature said: "sometimes the
hero looked different in different shots." [S3] Another maker found that even one changed word does it: one
prompt says "dark hoodie", the next says "black jacket", and the model invents a new person.

**2. Lips and feelings.** The same feature's makers: "AI technology cannot produce exact lip sync or
convincing emotion." [S3] Many short films avoid the problem: a narrator tells the story and nobody speaks
on screen.

**3. Movement with no plan.** The research lab's team wrote that with text alone, "movement was random,
uncontrolled, and often bizarre." [S1] In another film a falling video tape "morphed into a vinyl record"
because the model had too little direction. [S2]

**4. Many takes.** Makers report about three takes for every shot they keep. One documented 3-minute
episode needed 164 clips to get 41 good ones. A realistic plan throws away 30 to 50 percent of all clips.

**5. Writing inside the picture.** A home film-maker's model kept painting a word on an empty board, "in
different fonts each generation." [S6] Titles and captions belong in the edit, never in the AI picture.

**6. The tool disappears.** A studio film planned for a big festival missed its premiere because the video
model it was built on was shut down. [S4] Keep the script, the sheets and the key pictures as your own files,
so that another model can make the shots.

**7. Sameness.** Where thousands of AI comic dramas are released every month, viewers complain about
"copy-paste faces" and cannot tell characters apart. A look of your own matters.

## How a character is kept the same

No single trick does it. Film-makers stack several:

1. **One fixed description.** Write the character once (body, hair, clothes, one or two marks) and paste the
   same words into every prompt. Never rewrite it by hand.
2. **A character sheet as a reference picture.** Modern picture models can edit: you give one to three
   pictures (the character, a second character, the place) and say what the new picture should show. Open
   models of this kind are Qwen-Image-Edit and FLUX.2 klein. [S7] [S8] This is the heart of the recipe.
3. **Remind the model.** When a face drifts at a close-up, attach the first sheet again.
4. **References inside the video model.** Many video models now take several pictures of a person, an object
   or a place and keep them through a shot. It helps, but on a film-school style test the best model reached
   about 87 points of 100, and none came close to full marks. [S9]
5. **First and last frame.** Give the video model the first picture and the last picture of the shot. The
   face is then fixed at both ends.
6. **A trained character.** For a series, a small add-on model can be trained on one character or one art
   style. It holds the face best and costs a few dollars on a hosted trainer or a rented card.
7. **A check before a shot is accepted.** Same face, same clothes, same object, same light, same place. If
   one answer is no, the shot is not finished.

What still fails: extra people appear in a picture, clothes change in small ways, the style shifts when work
is spread over several days, and long shots drift more than short ones.

**A place** is kept the same in two ways: one empty picture of the place used in every shot there, or one
all-round picture of the room, from which the right background is cut for each camera angle.

Some popular face-copy add-ons are built on face models that are for research only. Tulika does not use them.

## How the camera is controlled

**Camera words work only sometimes.** In one public test, ten paid video models got the same 16 camera
moves. The best one followed 10 of the 16 fully. Several well-known models followed 1 to 5. No model managed
a move straight down or the "dolly zoom". [S5]

What gives real control, from the weakest to the strongest:

| Way | How it works |
|---|---|
| Say where things are | "The window is on the right, the bar is behind her" works better than "the camera turns left" |
| First and last frame | The camera has to travel from picture A to picture B |
| A camera path | Some open models take a drawn path: pan, tilt, zoom, arc [S10] |
| Depth, outline or pose | A grey depth picture, a line drawing or a stick figure for every frame guides the model [S10] |
| A rough scene first | Build the scene roughly in 3D or animate it roughly by hand, then let the model repaint it. This is what the research lab's film used [S1] |

**How long one shot can be.** The open model most people use, Wan 2.2, makes about 5 seconds at a time.
[S11] Paid models now make 15 seconds, and the newest 30 to 45 seconds, with sound. Most film shots are
2 to 5 seconds long anyway.

**Joining shots.** A plain cut is the safest. To continue a movement, the last frame of one shot becomes the
first frame of the next. Long chains slowly change colour and face, so chains are kept short.

## Voices, lips, music and sound

- **Voices.** Write Hindi in Devanagari and English words in Latin letters. Write numbers as words. Make one
  sentence at a time, then let a speech-to-text model listen and remake any line that came out wrong.
- **Free Hindi voices** that fit a small laptop exist (Chatterbox Multilingual for Hindi, ZONOS3-Mini,
  small "pocket" models that run on the processor, IndicF5). [S12] [S13] Their Hindi has few independent
  tests. In the one large listening test with native speakers, the only open model that took part came last,
  behind the paid voices. [S14] So Tulika must let the creator listen and choose.
- **One bigger open model works too.** Maya 2 Native (Apache 2.0) can copy a voice from a few seconds. Its makers say it
  peaks at about 9.2 GB of graphics memory; compressed to 8 bits it ran on our 4 GB card, about 6 seconds a take
  (measured on 26 Dec 2026).
- **Lips.** For a drawn character, a small free program (Rhubarb) picks mouth shapes from the sound, and
  code swaps the mouth. It works for any language in its sound-only mode. [S15] One open model for real
  mouth movement (MuseTalk) has been shown by its makers on a 4 GB card. [S16] Nobody has published a test
  with Hindi speech, so test a few lines first.
- **Music and sound effects.** Open models with licences that allow paid work exist (ACE-Step for music,
  Stable Audio's small models for effects) [S17] [S18], next to free libraries. Several well-known research
  models for sound are for non-commercial use only, so the licence is checked every time.

## A comic or manga turned into a film

| Way | What happens | Needs |
|---|---|---|
| Motion comic | Panels are cut out; the camera pans and zooms; hits get a shake and a flash; a narrator and a few character voices speak | Only the laptop |
| Layers | A panel is split into front, middle and back, and the layers move a little against each other | The laptop for depth; a bigger card to cut clean layers |
| A panel as the first frame | The speech bubbles are cleaned away and a video model moves the panel for a few seconds | A rented card or a paid model |
| Redrawing | The panel is coloured or redrawn in a new style first, then moved | A rented card or a paid model |

What viewers said in 2026: moving panels made with the newest video models can now be mistaken for real
animation, which angered people who make animation by hand. An official motion comic drew mostly negative
comments when viewers saw signs of AI in it. Machine-made dubs lost viewers where every character had the
same flat voice. The safe form is a motion comic with one good narrator, a few clear character voices, and
moving shots only for the big moments.

## Checking quality

- Most film-makers still check by eye, with a short yes or no list for every shot.
- General chat models are weak at spotting faults in video. In one study, a small model trained for the job
  found 84 percent of faults, the best general model 67 percent. [S19]
- What code can check cheaply: does a voice line match its text, does the picture flicker from frame to
  frame, does the last frame still look like the first.
- What Tulika adds: sheets of still frames from every shot, looked at by a fresh helper that knows the
  character sheets but not why a shot was made.

## What runs where

| Job | Small laptop (4 GB card, 14 GB memory) | Rented card (24 GB) | Paid service |
|---|---|---|---|
| Story, script, shot list | Yes (the writing model runs in the cloud) | | |
| Drawings moved by code, maps, titles | **Yes.** One minute of full HD in under a minute (measured) | | |
| Motion comic, pan and zoom, depth | Yes | | |
| Pictures | Slowly: about a minute for an anime-style picture [S20]; modern models only small or very slow | Seconds each (Z-Image, FLUX.2 klein) [S8] [S21] | 1 to 13 cents each |
| Edits that keep a character | No | Yes (Qwen-Image-Edit) [S7] | Yes |
| AI video | **No.** Tests on such cards gave clips of about a second and a half, with more memory than this laptop has | Yes (Wan 2.2): about half a minute to two minutes a shot [S11] [S22] | Yes, with sound |
| Hindi voice | Yes (measured: one model uses 3.6 of the 4 GB) | | Yes, a few rupees per 1,000 letters |
| Mouth shapes | Yes (Rhubarb; MuseTalk on a few shots) | Talking-picture models | About 5 cents a second |
| Music, sound effects | Probably (makers' claims; not yet tested here) | Yes | Yes |
| Sharpening, smoother motion | Yes (Real-ESRGAN, RIFE) | Stronger models | Yes |
| The edit | Yes | | |

**Free cloud cards** exist, but each has a catch. Kaggle gives about 30 hours a week on older cards, and
its terms speak of personal, non-commercial use, so read them before using it for paid work. Colab's free
tier does not allow the usual picture and video tools with their own web page. Modal gives 30 dollars of
credit a month. Cloudflare gives a small daily amount that is enough for some dozens of pictures. Free
offers change often.

**Rented cards** cost, per hour: about 0.45 to 0.89 dollars for an RTX 4090 and 0.66 to 1.39 dollars for
an RTX 5090, depending on the provider (RunPod, Vast.ai and others). They bill by the second. [S23]

## What a finished minute costs

One finished minute is counted as 12 shots of 5 seconds. Pictures need 1.5 tries on average and video
needs 3 takes for every kept shot. Voices and code-made movement run on the laptop for nothing. All sums
are our own estimates from the prices in the sources.

| Recipe | What is made | Rented card | Open models on a pay-per-picture service | Top paid video models |
|---|---|---|---|---|
| Stills moved by code | 18 pictures | about 9 minutes of card: **7 to 13 cents** | 18 x 3 cents: **about 55 cents** | not needed |
| A mix: 10 stills and 2 moving shots | 15 pictures, 6 clips | about 18 minutes: **14 to 27 cents** | about **1 dollar** | about **3.50 to 8 dollars** |
| All AI video | 18 pictures, 36 clips | about 1 to 1.2 hours: **50 cents to 1.30 dollars** | about **4 dollars** | about **18 to 58 dollars** |

Real films cost more than these sums. Makers who publish their bills report several hundred dollars for a
finished minute, because they keep only one clip in four, use the most costly models at full size, repair
shots, sharpen everything and pay monthly plans. The sums above are the floor, not the usual bill.

**What this means for Tulika.** The cheapest good film is made mostly from approved still pictures that
move by code, with AI video kept for the few shots that need it. The laptop does the plan, the voices, the
code-made movement and the edit. One short batch on a rented card, or a few paid shots, does the rest, and
the price is shown before anything is made.

## Sources

All read on 26 Dec 2026.

- **[S1]** A research lab's film team on how their festival short was made.
  https://blog.google/innovation-and-ai/models-and-research/google-deepmind/dear-upstairs-neighbors/
- **[S2]** One video company's write-up of its animated short, made in under a week (the link is in the
  owner's private report).
- **[S3]** A magazine report on a full-length feature made by two people.
  https://www.theweek.in/theweek/leisure/2025/05/10/how-a-kannada-priest-set-out-to-make-indias-first-certified-ai-film.html
- **[S4]** A news report of May 2026 on a studio film that lost its video model (the link is in the owner's
  private report).
- **[S5]** A public test of 16 camera moves on ten video models, one take each, clips made in November 2026
  (the link is in the owner's private report).
- **[S6]** One home film-maker's write-up of a reel made on a 12 GB card (the link is in the owner's private
  report).
- **[S7]** Qwen-Image-Edit-2511, model card (Apache 2.0). https://huggingface.co/Qwen/Qwen-Image-Edit-2511
- **[S8]** FLUX.2 klein 4B, model card (Apache 2.0). https://huggingface.co/black-forest-labs/FLUX.2-klein-4B
- **[S9]** FilmBench, a film-grade test of video models. https://huggingface.co/papers/2607.24241
- **[S10]** Wan2.2-Fun Control, model card (Apache 2.0).
  https://huggingface.co/alibaba-pai/Wan2.2-Fun-A14B-Control
- **[S11]** Wan 2.2, the makers' page (Apache 2.0). https://github.com/Wan-Video/Wan2.2
- **[S12]** Chatterbox Multilingual for Hindi (MIT). https://huggingface.co/ResembleAI/Chatterbox-Multilingual-hi
- **[S13]** ZONOS3-Mini (Apache 2.0) and IndicF5 (MIT). https://huggingface.co/Zyphra/ZONOS3-Mini ,
  https://huggingface.co/ai4bharat/IndicF5
- **[S14]** A listening test of voices in Indian languages with native speakers.
  https://arxiv.org/html/2604.21481
- **[S15]** Rhubarb Lip Sync (MIT). https://github.com/DanielSWolf/rhubarb-lip-sync
- **[S16]** MuseTalk (MIT). https://github.com/TMElyralab/MuseTalk
- **[S17]** ACE-Step 1.5 (MIT). https://github.com/ace-step/ACE-Step-1.5
- **[S18]** Stable Audio 3 Small SFX. https://huggingface.co/stabilityai/stable-audio-3-small-sfx
- **[S19]** A study on finding faults in generated video. https://arxiv.org/html/2601.20297v1
- **[S20]** A user's settings for an SDXL-class model on a 4 GB laptop card.
  https://comfy.icu/models/117996/SDXL-config-ComfyUI-Fast-generation-4GB-vRAM-refiner
- **[S21]** Z-Image Turbo, model card (Apache 2.0). https://huggingface.co/Tongyi-MAI/Z-Image-Turbo
- **[S22]** A 4-step build of Wan 2.2 with its makers' timings. https://huggingface.co/lightx2v/LightWan2.2-A14B
- **[S23]** Price pages. https://www.runpod.io/pricing , https://fal.ai/pricing , https://modal.com/pricing
