# Tulika AI, Phase 0: a 3D shot made only by code

Tested on 26 Dec 2026, on the laptop (Windows 11, an NVIDIA RTX 3050 with 4 GB, a built-in AMD graphics chip, 14 GB of
memory).

**The question:** can a coding assistant make a "cinematic" 10-second 3D shot with free code libraries alone, and what
does it cost in time, memory and work?

**The short answer:** yes, it works, and it is fast: the 10 seconds render in **31 seconds** on the NVIDIA card, the
same file every run. The picture has real depth, light and mood, but it is a stylised low-poly shot, not a film frame.

## What the trial is

One shot, 10 seconds, 1920x1080, 30 pictures a second, with sound. No footage, no 3D program, no AI picture model:
every picture is drawn by code.

- **The scene:** a street of simple houses at dusk. Street lamps start one by one, windows come on, and at the end the
  round window of a tower lights up. Mountains, a moon, stars and fireflies give depth.
- **The camera:** a slow push-in along the street with a small arc to the right and a rise, eased at both ends. The
  focus moves from the first lamp to the tower.
- **Light effects:** bloom (bright things glow) and depth of field (what is out of focus is soft), plus a dark edge and
  a little film grain.
- **Sound:** made by maths in `make-sound.mjs` and written as a WAV file: a soft drone, a small chime as each lamp
  starts, a rush of air as the camera passes a lamp, a bell and a low swell when the tower lights up.
- **The scene is data:** `scene.json` holds the camera path, the focus, the look and the second of every event. The
  picture and the sound both read it, so a sound always lands on its frame.

Libraries: three.js 0.188 (3D in the browser, MIT) with its own bloom and depth-of-field passes; esbuild (packs the code
into one file); the HyperFrames engine 0.10.41 (a headless browser draws each frame, ffmpeg joins them); ffmpeg.

## The results

| File | What it is |
|---|---|
| `results/shot-10s.mp4` | the film, 3.0 MB, with sound |
| `results/still-1s.jpg`, `still-4s.jpg`, `still-7s.jpg`, `still-9_5s.jpg` | four pictures from it |
| `results/pass-depth.mp4` | the same shot as a grey depth pass (near is white), 1.5 MB |
| `results/pass-edges.mp4` | the same shot as an outline pass (white lines on black), 5.4 MB |
| `results/measurements.jsonl` | one line for every measured run |

## How to run it again

From this folder (`phase0/3d-test`):

```
npm install
node build.mjs
node make-sound.mjs
node render.mjs beauty --nvidia
node stills.mjs
```

Other runs:

```
node render.mjs beauty              (the built-in graphics chip instead of the NVIDIA card: about 10 minutes)
node render.mjs plain --nvidia      (the same scene without bloom and depth of field)
node render.mjs depth --nvidia      (the depth pass)
node render.mjs edges --nvidia      (the outline pass)
node drive.mjs beauty --flags="--use-angle=d3d11 --force_high_performance_gpu" --draw-only --every 5
```

`render.mjs` uses the engine and the headless browser that are already on this laptop
(`~/.cache/editkaro/graphics/node_modules`; for another place set `TULIKA_ENGINE_HOME`). `drive.mjs` is the same page
without the engine: the script starts the browser itself. It was written to try browser flags the engine does not pass
on, and to time the drawing alone.

## Measurements

All for the same 10 seconds (300 pictures, 1920x1080).

### Time, by graphics chip

| How it was rendered | Which chip drew | Time for the 10 seconds |
|---|---|---|
| The engine, left alone | none: the browser drew in software | about 16 minutes (est.: a 1-second piece took 94 s) |
| The engine with `--browser-gpu` | the built-in AMD chip | 10 min 0 s (measured once, with the first, heavier file settings) |
| The engine with `--browser-gpu` and one variable (`render.mjs --nvidia`) | the NVIDIA RTX 3050 | **31.3 s** and 31.4 s (two runs) |
| The same, bloom and depth of field off | the NVIDIA RTX 3050 | 34.7 s |
| The depth pass / the outline pass | the NVIDIA RTX 3050 | 30.5 s / 28.9 s |
| Our own script, one browser | the NVIDIA RTX 3050 | 77.8 s |
| Our own script, one browser | the built-in AMD chip | stopped after 13 minutes, a bit over half done (est. from the file's size) |

The chip's name was read from the browser itself in every run (the page prints its WebGL renderer text, and one test
render stamped it on the picture): "AMD Radeon(TM) Graphics", "NVIDIA GeForce RTX 3050 Laptop GPU", or "SwiftShader"
(software).

### What bloom and depth of field cost

Drawing one picture, without saving it (60 pictures spread over the shot, two samples each):

| Chip | With the effects | Without | The effects cost |
|---|---|---|---|
| NVIDIA RTX 3050 | 11 to 14 ms | 7 to 12 ms | 2 to 4 ms a picture |
| Built-in AMD chip | 48 to 50 ms | 23 to 28 ms | 22 to 25 ms a picture: the time doubles |

In a whole render on the NVIDIA card the effects do not show at all (31 s with, 35 s without). Drawing takes about
4 of the 31 seconds. The rest is taking a picture of each frame out of the browser and packing the video.

### Memory

| Run | Laptop memory, the render's own programs | NVIDIA card memory |
|---|---|---|
| The engine on the NVIDIA card (it starts 5 browsers) | 2.8 GB at most | rose by about 2.2 GB (1.5 GB to 3.7 GB of 4 GB) |
| The engine on the built-in chip (2 browsers) | 2.1 GB | not used |
| Our own script on the NVIDIA card (1 browser) | 1.4 GB | rose by 0.3 GB in one run, 1.5 GB in another |
| The engine in software (1 browser) | 0.9 GB | not used |

The card was not empty: other jobs on the laptop held about 1.4 GB of it during most runs (0.1 GB at one moment). So the
card numbers are not exact. With 5 browsers the card came within 0.3 GB of full; `--workers 2` would leave more room.

### Is it the same every run?

- Two renders on the NVIDIA card gave **the very same file**, byte for byte (the same MD5; ffmpeg's PSNR between them is
  "infinite"). The engine drew the frames in 5 browsers at once, out of order, and the result was still identical.
- NVIDIA card against built-in chip (seconds 4 to 6): SSIM 0.9946, PSNR 50.2 dB. That is the same picture to the eye;
  the small rest is two chips rounding differently and two separate video encodes.

### The NVIDIA card

It could be used, with no change to Windows settings:

- **In the engine:** `--browser-gpu` alone picks the built-in chip. Adding the environment variable
  `SHIM_MCCOMPAT=0x800000001` for the browser (the engine lets it through with
  `HYPERFRAMES_CHROME_ENV_PASSTHROUGH=SHIM_MCCOMPAT`) picks the NVIDIA card. `render.mjs --nvidia` does exactly this.
  The variable is not in any manual we know of. It worked here today; a driver or Windows update could end that.
- **In a browser started by our own script:** the flags `--use-angle=d3d11 --force_high_performance_gpu` pick the NVIDIA
  card. The engine has no way to pass extra browser flags.
- **What did not switch the chip:** the page asking for "high performance" graphics, and the variable
  `ANGLE_PREFERRED_DEVICE=nvidia`.

## How much work it was

- **Written:** 13 small files, about 900 lines. The scene itself is `src/main.js` (394 lines), `src/shared.js` (82)
  and `scene.json` (58); the sound is `make-sound.mjs` (115); the rest runs and measures.
- **Tries until it looked right:** three looks at still pictures, then one small change for the file size.
  1. It rendered at the first try, but the lamps were far too bright and the glow washed out the whole picture.
  2. Lights and glow fixed; the depth of field did nothing (a wrong number of ours).
  3. Fine. Then less film grain, because grain made the file 50 MB.
- **Downloaded:** about 5.5 MB (three.js and a part of esbuild, into `node_modules` here). Nothing else.

### What went wrong on the way

- **Left alone, the engine draws 3D in software** on this laptop: 3 seconds a picture. It had measured earlier that
  software was faster for flat pages and remembered that. For 3D it must be told (`--browser-gpu`).
- **The built-in chip is very slow at handing pictures back.** It draws a picture in 50 ms, but saving each one takes
  1 to 2 seconds, in the engine and in our own script alike. We did not find out why. On the NVIDIA card this does not
  happen.
- **The depth of field that comes with three.js is simple:** it blurs by plain distance. One line was swapped so that
  near things blur more, as a lens does. It is still a cheap blur: bright points become soft blobs, not clean discs.
- **The engine's checker reports 4 errors** for this page (no animation timeline, and three lines inside three.js
  itself that the shot never runs). The render is correct and repeatable all the same, as measured above.
- **Film grain is costly:** with strong grain the 10 seconds were 50 MB. With less grain and a ceiling on the data
  rate they are 3 MB.
- **The laptop was not idle:** other jobs ran during the trial. Times may be a little better on a quiet laptop.

## An honest look at the picture

It is a good-looking demo, not cinema. What works: the camera move is smooth and feels planned, the focus pull from the
lamp to the tower reads clearly, the dusk light and the lamps starting one by one give mood, and near and far are
clearly apart. What gives it away: every house is a plain box with a roof, there are no textures, doors, people or
anything alive, the lamps throw no shadows, and at second 7 a lamp close to the camera is a burnt-out white blob.

What a creator would still polish by hand:
- detail and life (doors, signs, smoke, a figure, things that move);
- surfaces (the walls and the street are flat colours);
- the light balance shot by shot (what glows, how much);
- the sound: it was checked by numbers only (loudness, and the times come from the same data as the picture). Nobody
  has listened to it yet. It is a simple synthetic sound, not a score.

## As a "blueprint" for an AI video model

The same scene, camera and timing wrote two more videos, each in about 30 seconds and at the first try:

- **Depth** (`pass-depth.mp4`): how far each point is, near is white. Things further than 170 m (the mountains) are
  black, as is the sky.
- **Outlines** (`pass-edges.mp4`): white lines where a shape ends or a surface turns.

They match the film frame for frame, because all three come from the same `scene.json`. What is still missing for real
use: windows and the street's edge have no outline (they lie flat on a surface), and a video model wants its own picture
size and frame rate, which are two numbers in `scene.json`. Whether such a model then runs on a 4 GB card was not part
of this trial.

## What it shows about code-made 3D

- Simple 3D with a planned camera, glow, focus and matching sound can be made from code alone, and it renders about
  three times slower than real time on this laptop's NVIDIA card (31 s for 10 s), the same every time.
- Once the scene is data, a second shot of the same kind is a new `scene.json`, not new code.
- Code is good at what is regular: buildings, lights, camera paths, timing. It is weak at what makes a picture feel
  alive: faces, cloth, clutter, texture. For those, the code-made shot is better used as the plan (camera, depth,
  outlines) than as the final picture.
