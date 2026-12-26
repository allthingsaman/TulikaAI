# Tulika AI

**Videos made from nothing.** Give it a topic, a brand's website, a comic, or a story with a design, and it makes the video:
researched, written, voiced, drawn and put together. *Tulika* is Hindi for an artist's brush.

**State:** planned in detail; the first laptop tests are done; the app itself is not built yet.

- **[docs/plan.md](docs/plan.md)**: the whole idea, the nine stages of every video, and the eight phases.
- **[phase0/results/README.md](phase0/results/README.md)**: what the first tests showed (the animation engine, a Hindi voice).
- **[phase0/](phase0/)**: the tests themselves.

Tulika AI is one of the six Vishwakarma projects. EditKaro finishes its videos, ClipKaro cuts the shorts, PostKaro posts them.

## Run the first test again

One 60-second map scene in Hindi, drawn by code. You need Node.js 22 or newer and ffmpeg.

```
cd phase0/engine-test/shared
npm install
node build-map.mjs
node build-hf.mjs
```
Copy `node_modules/gsap/dist/gsap.min.js` from there into `phase0/engine-test/hf/assets/`. Then, in `phase0/engine-test/hf`:
```
npx hyperframes render
```

The voice test (`phase0/voices/run_chatterbox.py`) needs an NVIDIA card with 4 GB. It also needs a `vendor` folder that is not
here: Resemble AI's Hindi demo (`space-hi`) and its sample voice (`hi_f1.flac`), from their Hugging Face page.

## Credits

- The country outlines: Natural Earth (public domain), through world-atlas.
- The fonts: Noto Sans Devanagari and Poppins (SIL Open Font Licence).
- The test voice: Chatterbox by Resemble AI (MIT), speaking with their own sample voice. The files are AI-made.
