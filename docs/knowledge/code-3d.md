# 3D made by code, and the "blueprint" idea

Researched on 26 Dec 2026 (task TA-001, part 4a). This page explains, in simple words, what the free libraries
for 3D and animation by code are for, what such 3D can and cannot show, and whether a simple 3D scene can serve
as a "blueprint" that an AI video model paints over. It names libraries, open models, free asset libraries and
the 3D program, because Tulika may use them. It names no film-maker, channel or product: "one film team" or
"one workflow author" stands for a real, documented case. The tags like [S1] point to "Sources" at the end.
`(est.)` marks our own estimate.

Versions and prices change every few weeks. Every number here was read on 26 Dec 2026.

## The short answer

- **A coding assistant can make real 3D shots by writing code.** The maker of one assistant showed, on
  21 Dec 2026, one continuous zoom from a redwood forest down to atoms, with a scale bar, rendered by code.
  The post names no library, no time and no number of tries. [S1]
- **The free libraries are real, and most are well kept.** Three have a catch: one has had no public update
  since 2024, one is not free for a channel that earns, and the bridge between assistants and the 3D program
  can run any code on your computer. [S2] [S8] [S10]
- **Code-made 3D is strong at things and weak at people.** Worlds, space, maps, vehicles, machines, charts and
  stylised scenes work. Acting faces, hands, hair, cloth, crowds and lip sync do not, from code alone.
- **The blueprint idea works, and it is now measured.** A simple 3D render fixes the camera, the places and
  the timing; a video model paints the final picture over it. The best models keep the layout and the camera
  better than a text prompt does. None keeps everything. [S13] [S14] [S15]
- **Not proven:** that the same character keeps the same face and clothes across many shots this way. Nobody
  has measured it.
- **The blueprint itself can be made on a small laptop for free.** Only the painting needs a rented graphics
  card or a paid service: about 25 US cents to 2.25 dollars for one 5-second take (est.).

## What each library is for

| Library | Its job | Free to use? | Still kept up? | Same frames every time? |
|---|---|---|---|---|
| three.js | 3D in the browser: worlds, objects, light, particles | Yes (MIT) | Yes, a release on 21 Dec 2026 | Only when the scene is written as "for frame N, draw this" |
| React Three Fiber | three.js written as small React parts | Yes (MIT) | Yes | Yes inside a frame-driven video tool [S5] |
| Rapier | Physics: things fall, roll and crash for real | Yes (Apache 2.0) | Yes | Yes, its makers promise the same result on every machine, under conditions [S3] |
| Theatre.js | A timeline for the camera and for motion, with an editor | Core yes (Apache 2.0); the editor is AGPL | **No public update since 2024** [S2] | Yes when code sets the time (est.) |
| pmndrs/postprocessing | The "cinema" finish: glow (bloom), depth of field | Yes (Zlib) | Yes | Yes for effects that do not use the clock (est.) |
| Tone.js | Sound and simple music written as code | Yes (MIT) | Yes, slowly | Yes, it can render sound into a file-like buffer [S4] |
| GSAP | Smooth 2D motion for text and shapes | Yes, also for earning use; not inside a no-code animation builder that competes with its owner [S6] | Yes | Yes |
| Remotion | Video written as React code | Free for one person and for companies of up to 3 people; larger ones pay [S7] | Yes | Yes, it is built on the frame number |
| HyperFrames | Turns any web page animation into a video file | Yes (Apache 2.0) | Yes, a release on 26 Dec 2026 | Yes: "same input, same frames, same output" [S9] |
| Manim | Maths, graphs and diagrams, in Python | Yes (MIT) | The community edition yes; the author's own edition has no release since 2024 | Yes (est.) |
| MoviePy | Cutting and joining video in Python | Yes (MIT) | Quiet since 2025 | Yes (est.) |
| LYGIA | Ready-made shader pieces: noise, light, colour | **Only for use that earns nothing.** For earning use: a 30-day trial, then a paid licence [S8] | Yes | Yes (est.) |
| Lottie | Small vector animations: icons, stickers | Yes (MIT) | The classic player is quiet; a newer player (dotLottie) is kept up | Yes |
| Skills for assistants | Guides that teach a coding assistant one of these tools | Mostly free | Yes | not applicable |
| Blender, driven by Python | The full 3D program, run by a script, with no window | Yes (GPL) | Yes, version 5.3.1 of 8 Dec 2026, a download of 384 to 425 MB [S11] | Yes (est.) |
| MCP for Blender | A bridge: the assistant talks to an open Blender | Yes (GPL since version 2.4.0) | Yes | Depends on the scene |

**"Same frames every time" matters for video.** A normal 3D web page animates by the clock, so two runs are
never quite the same. For a video the scene must answer one question: "what does frame number N look like?"
Then a tool steps through the frames one by one and saves each. HyperFrames and Remotion both work this way.
Random numbers need a fixed starting value, and physics must move by the same small step on every frame.

**Other good choices** that often go unmentioned: Babylon.js and PlayCanvas (two more 3D engines for the
browser, both free and well kept), Godot (a free game engine with a film mode that writes every frame at a
steady pace, so "the visual output remains identical" on a slow or a fast computer [S12]), and Gaussian-splat
scenes (a real or AI-made place stored as millions of soft dots: a real-looking place with a free camera, but
no moving characters).

## Three warnings

1. **Theatre.js looks alive but is not, in public.** Its page says version 1.0 is "around the corner" and that
   work moved to a private place for a while. The last public release is from May 2024. Do not build on it.
   A camera move can be written as plain numbers per frame instead. [S2]
2. **LYGIA is not free for a channel that earns.** Its licence allows 30 days of trial for commercial use.
   The shader pieces it offers can be written by hand, or taken from three.js itself. [S8]
3. **The Blender bridge runs any code.** Its own page says it "allows running arbitrary Python code in
   Blender, which can be powerful but potentially dangerous", and that its connection "has no authentication
   or encryption". It was renamed in September 2026 (before: "blender-mcp") and its only real home is
   `ahujasid/mcp-for-blender`. In November 2026 at least 11 copies with fake stars appeared under look-alike
   names; they carried a program that steals passwords. We found no report that the real author's account was
   taken over: the copies only pretended to be him. [S10]
   **Tulika does not need the bridge.** Blender can run a script with no window open, which leaves no open
   door and gives the same frames each time. Blender's own makers also publish an official bridge.

## How well does an assistant write this code?

- On a public board for 3D objects written by assistants, the common faults are "flickering and invisible
  surfaces, as well as objects passing through each other". [S16]
- One write-up of the frame-by-frame method speaks of 2 to 3 rounds of looking and fixing as usual, and
  reminds readers that "free" means the tools, not the assistant's own usage. [S17]
- With Blender the usual fault is a mixed-up version: the assistant remembers commands from an older Blender.
  The cure is to give it the help pages of the installed version and to make a failed script stop loudly.
- So the honest rule is: **the first draft comes from the assistant, the last polish from a person** who
  looks at still frames and says what is wrong.

## What code-made 3D can show well

Each of these can be opened in a browser. They are small programs, not videos.

| Kind of shot | Example |
|---|---|
| Space | A galaxy, and an Earth with clouds [S18] |
| Sea, land and sky | A stormy sea; land made by a formula [S18] |
| Vehicles and machines | A car that drives and crashes with real physics [S18] |
| A cartoon look | Toon shading and drawn outlines [S18] |
| A stock figure that walks and runs | Ready-made motions blended together [S18] |
| Effects | A tornado, flames, a flock of birds [S18] |
| Maps | Routes, markers and flights over real places |
| Data and maths | Graphs, formulas and diagrams that build themselves |
| A zoom across scales | The forest-to-atoms demo [S1] |

A whole stylised feature film, rendered with Blender's fast engine (EEVEE) at about 0.5 to 10 seconds a frame
on its director's own computer, won the Oscar for animated features in 2025. That shows how far the direct,
stylised road goes in the hands of artists. [S19]

## What it cannot show

| Thing | Why |
|---|---|
| A person who acts a scene | We found no code-made example, not even in the assistant maker's own demos |
| Faces and lip sync | Code can only swap a few mouth and eye shapes |
| Hands and fingers | Hard for code; even the AI painters blur them [S13] |
| Hair and cloth | The 3D program can simulate both, but we found no report of an assistant doing it well |
| Animals, and two people who touch | The open model that makes motion from text leaves out animals, groups and feelings [S20] |

## Ready-made people and motions that are free

| Source | What you get | May a channel that earns use it? |
|---|---|---|
| Mixamo | Stock figures and motions; it also adds a skeleton to your own figure | Yes, royalty free; the raw files may not be passed on. Needs a free account |
| Quaternius | Low-poly people, animals and places | Yes; each kit is CC0 or its own free licence, with no credit needed [S21] |
| Poly Haven | Textures, skies, objects (no people) | Yes, CC0 [S22] |
| MakeHuman (MPFB) | A human maker inside Blender | Yes, the figures are CC0 |
| VRoid Studio | Anime-style figures | The parts you make are yours; each downloaded model has its own terms |
| Research sets of 3D models | Very many objects | No: each object has its own licence, and many forbid earning use |

The rows without a tag come from search results of the makers' own pages, which our reader could not open.
One well-known avatar service closed on 31 Jan 2026. A film should never depend on a service that can vanish.

**How far does a stock figure get you?** Walking, running, sitting, pointing, waving, dancing, falling: yes,
and the figure is exactly the same in every shot. A talk with feeling between two people: stiff. That suits a
low-poly or toy look, where stiffness reads as style. It also suits the blueprint, where the figure is only a
guide (est.).

**AI can also make 3D models and motions**, but not on a small laptop. One open model turns a picture into a
textured 3D object and needs a graphics card with 24 GB (TRELLIS.2, MIT licence). [S23] One open model turns a
sentence into a body motion and needs 24 GB or more; a newer one from the same makers turns a video of a
person into a motion on a 12 GB card. So you could act a move in front of your phone, and a figure repeats
it. [S20]

## The blueprint idea

Plain AI video has two old problems: the camera does not do what the words say, and things change between
shots. The blueprint attacks both.

**The idea:** build a simple grey 3D scene by code. It fixes where everything stands, how the camera moves
and how long the shot lasts. Then an AI video model paints the final picture over it.

```
the story line and the length of the voice line
        |
a simple 3D scene, written by code      ->  the camera path and the timing, as numbers
        |
render 81 frames (5 seconds)            ->  an outline video, a depth video, a colour-per-thing pass
        |
frame 1 + the character sheet           ->  a picture model paints ONE frame   (you say yes)
        |
guide video + that frame + a short prompt  ->  a video model paints the shot   (about 3 takes)
        |
check the result against the guide, keep the best take
```

**The passes**, each a small video or a row of pictures made from the same scene:

| Pass | What it looks like | What it is for |
|---|---|---|
| Outlines | White lines on black | Keeps the composition, leaves the painter free between the lines |
| Depth | Grey: near is bright, far is dark | Makes the painter follow the shapes more exactly |
| Colour per thing ("id") | Each character and object in one flat colour | For checking and for repainting one thing alone. We found no open model that takes it as a guide |
| Pose | Stick figures | For bodies, when people act |
| The painted first frame | One finished picture | Carries the style and the look of the character |
| Reference pictures | The character sheet, the empty place | The same files in every shot |

One workflow author who shares his method for free advises rendering both outlines and depth and trying
each, and keeping the guide's strength "as low as possible", because a looser guide gives a better
picture. [S24]

**The open models that can paint over a guide** belong to the Wan 2.2 family (Alibaba, Apache 2.0 licence).
One takes a guide video of outlines, depth or poses together with a reference picture of the subject, and
makes 81 frames, about 5 seconds. [S25] A sister model takes a start picture and a camera move from a short
list (zoom in, zoom out, pan up, down, left, right). [S26] For the single painted frame, an open picture
model with a matching guide add-on exists too (Z-Image Turbo). None of them runs on a 4 GB card.

## What is proven, and what is not

**Proven**

- **A simple 3D guide keeps the layout and the camera better than words.** A benchmark published in October
  2026 rendered 26 scenes from 61 camera positions as simple 3D, and let four video models paint them. With
  the best model, about half of the outlines of the true scene were kept; the unpainted grey render scored
  lower than the best painters. [S13]
- **The guide can be cheap.** The same benchmark fed the models guides from three.js, from Blender's fast
  engine and from Blender's slow, exact engine. No engine was clearly best. A laptop render is enough. [S13]
- **An assistant can write the guide.** A paper of December 2026 let assistants write three.js code for a
  clay-grey scene, and a video model painted it. The camera was followed better (0.891 against 0.847 and
  0.813 for two strong models without a guide), and things stayed in their state far better than in video
  made by code alone. [S14]
- **Film people already work this way.** One research lab's team with experienced animators made a festival
  short from rough 3D and rough drawings. Their words: "Text alone can't convey the nuance and specificity
  needed for narrative animated filmmaking." And: "None of our final shots were created in a single
  'one-click' generation." [S15]

**Not proven**

- **The same character across many shots.** The tests judge one clip at a time. Film-makers in one study
  named "challenges of continuity" without numbers. By eye, small drifts are reported: in one shared
  workflow a character's outfit "changed a little bit". [S24] [S27]
- **Fewer takes.** Nobody has shown that a guided shot needs fewer than the usual three takes.

**Where it still fails**

- The painter repaints; it does not trace. Even the two best models lost about 42 % of the guide's camera
  motion. [S13]
- Looking good and following the guide are different skills: the model people liked most kept the outlines
  least well. [S13]
- The open Wan model came third of four. It softened hands and shifted colours. [S13]
- Unusual motion is "corrected" to what is usual. Fast moves forward drift. [S13]
- Water, smoke and flying pieces are invented, not calculated: sometimes right, sometimes off. [S24]
- No pass carries a face. A small face in a wide shot is left to the painter (est.).

## What it would cost

The grey scene, the passes and your approval of the camera cost nothing on a laptop. Money is needed only
for the painting.

| Road | One 5-second take | One finished shot at 3 takes (est.) |
|---|---|---|
| The open Wan model, run for you by a hosting service, small size (480p) | about $0.25 [S28] | about $0.90 with the painted first frame |
| The same at 720p | about $0.51 [S28] | about $1.65 |
| A paid closed model, from the published price lists | $0.40 to $2.25 | $1.30 to $6.90 |
| A rented graphics card with 24 GB, at $0.45 to $0.89 an hour | 1.5 to 9 minutes of card time | $0.23 to $0.70 for the first shot of a session, less for the next ones |

So a blueprint shot costs about the same as a plain AI video shot. It is not cheaper. What it buys is
control: a camera you chose, and places that stay put.

**The smallest honest test** would be one scene with three shots of the same character (wide, medium,
close), each painted three times with the hosted open model at the small size: 9 takes at $0.25, under
3 dollars with the first frames (est.). It would answer the two open questions on your own material.

## The cheaper cousin: no AI video at all

The same 3D scene can simply be rendered as the final picture, in a look that code is good at.

- **Toon shading and outlines.** Both are ready-made in three.js and in Blender. [S18]
- **Painted surfaces, made once.** An AI picture model paints a wall, a street or a costume one time, and
  code sticks it onto the simple shapes. From then on every frame is free.
- **Camera projection ("2.5D").** One painted picture of a place is projected onto rough shapes of that
  place. The camera can then drift or push in a little and the picture gains real depth. Move too far and
  holes show behind things.
- **How good is it?** In artists' hands, good enough for an Oscar (above). From an assistant's first draft:
  a clean low-poly or toy look, characters that are identical in every shot, and stiff acting (est.).
- **Why it matters:** every shot made this way needs no rented card. And the same scene is at once the
  blueprint for the shots that do need the AI painter. One scene, two uses.

## The trial on the laptop (26 Dec 2026)

One 10-second shot was made by code alone: a street of simple houses at dusk, lamps that start one by one, a slow
camera push-in, glow, depth of field and a soundtrack made by maths. Full HD, 30 pictures a second. Everything is in
[phase0/3d-test](../../phase0/3d-test/README.md), with the film, four stills and the exact commands.

| What was measured | Result |
|---|---|
| Render time on the NVIDIA card (RTX 3050, 4 GB) | **31 seconds** |
| Render time on the laptop's built-in graphics | 10 minutes |
| Render time in software (what the engine picks when left alone) | about 16 minutes (est. from a 1-second piece) |
| The same film every run? | yes, byte for byte on the same card |
| Memory | 2.8 GB of the laptop's, about 2.2 GB of the card's |
| The depth pass and the outline pass | about 30 seconds each, matching the film frame for frame |
| Work | 13 small files, about 900 lines, three looks until it was right |
| Assistant usage | about 280,000 tokens for the whole trial, measuring and mistakes included |
| Cost | nothing; 5.5 MB downloaded |

**What it shows.** The camera, the focus, the light and the mood work, and a second shot of the same kind is only a
new data file. It is a good-looking demo, not cinema: the houses are plain boxes, nothing is alive, one lamp burns out
to white. The sound was checked by its loudness only; nobody had listened to it when this was written.

**The practical find:** the engine has to be told to use the NVIDIA card. It then draws 3D about 19 times faster than
on the built-in chip (our sum: 31 seconds against 10 minutes, the slow run measured once). The switch is one undocumented setting, so an update of the driver could end it.

**For the blueprint:** the free half of the idea is proven on this laptop. The camera, the depth and the outlines come
out of the same scene in about 90 seconds. The painting half was not tried: it costs money.

## Sources

All read on 26 Dec 2026, unless a line says otherwise.

- **[S1]** The launch post with the forest-to-atoms demo.
  https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
- **[S2]** Theatre.js, its own page and package list.
  https://raw.githubusercontent.com/theatre-js/theatre/main/README.md , https://registry.npmjs.org/@theatre/core
- **[S3]** Rapier on getting the same result every time.
  https://rapier.rs/docs/user_guides/javascript/determinism
- **[S4]** Tone.js, rendering sound without playing it. https://tonejs.github.io/docs/15.1.22/functions/Offline.html
- **[S5]** Remotion with three.js. https://www.remotion.dev/docs/three
- **[S6]** GSAP's licence. https://gsap.com/community/standard-license/
- **[S7]** Remotion's licence and prices. https://www.remotion.dev/docs/license/pricing.md
- **[S8]** LYGIA's licence. https://raw.githubusercontent.com/patriciogonzalezvivo/lygia/main/LICENSE.md
- **[S9]** HyperFrames, its own page. https://raw.githubusercontent.com/heygen-com/hyperframes/HEAD/README.md
- **[S10]** MCP for Blender: its own page, the note on its new name, and the report of fake copies.
  https://raw.githubusercontent.com/ahujasid/mcp-for-blender/HEAD/README.md ,
  https://github.com/ahujasid/mcp-for-blender/issues/366 , https://github.com/ahujasid/mcp-for-blender/issues/440
- **[S11]** Blender's download folder with file sizes. https://download.blender.org/release/Blender5.3/
- **[S12]** Godot's film mode. https://docs.godotengine.org/en/stable/tutorials/animation/creating_movies.html
- **[S13]** RenderBench, a test of painting video over simple 3D renders (first half of the page read).
  https://arxiv.org/html/2610.08684v2
- **[S14]** CodeV, a paper on video guided by code-made 3D. https://arxiv.org/html/2612.07890v1
- **[S15]** A research lab's film team on how their festival short was made.
  https://blog.google/innovation-and-ai/models-and-research/google-deepmind/dear-upstairs-neighbors/
- **[S16]** A public board for 3D objects written by assistants, announced on the three.js forum on
  9 Oct 2026 (the link is in the owner's private report).
- **[S17]** One write-up of the frame-by-frame method (the link is in the owner's private report).
- **[S18]** The three.js examples; their names were checked in the list of examples.
  https://threejs.org/examples/files.json , for example https://threejs.org/examples/#webgpu_tsl_galaxy ,
  https://threejs.org/examples/#physics_rapier_vehicle_controller ,
  https://threejs.org/examples/#webgl_materials_toon , https://threejs.org/examples/#webgpu_postprocessing_outline ,
  https://threejs.org/examples/#webgl_animation_skinning_blending
- **[S19]** An interview on the 3D program's own site about that feature film (seen in a search result; the
  page itself refused our reader). https://www.blender.org/?p=93732
- **[S20]** HY-Motion 1.0, text to motion, and its video-to-motion sister. https://github.com/Tencent-Hunyuan/HY-Motion-1.0
- **[S21]** Quaternius, licence questions. https://quaternius.com/faq.html
- **[S22]** Poly Haven's licence. https://polyhaven.com/license
- **[S23]** TRELLIS.2, picture to 3D (MIT). https://github.com/microsoft/TRELLIS.2
- **[S24]** One workflow author's free video guide, read through its captions (the link is in the owner's
  private report).
- **[S25]** Wan2.2-VACE-Fun, model card (Apache 2.0). https://huggingface.co/alibaba-pai/Wan2.2-VACE-Fun-A14B
- **[S26]** The guide for Wan 2.2 camera control. https://docs.comfy.org/tutorials/video/wan/wan2-2-fun-camera.md
- **[S27]** PrevizWhiz, a study with film-makers on rough 3D plus AI video. https://arxiv.org/abs/2602.03838
- **[S28]** A hosting service's price for the open Wan guide model.
  https://fal.ai/models/fal-ai/wan-22-vace-fun-a14b/depth/llms.txt
