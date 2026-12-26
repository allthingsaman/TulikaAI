# Tulika AI

**Videos made from nothing.** Give it a topic, a brand's website, a comic, or a story with a design, and it makes the video:
researched, written, voiced, drawn and put together. *Tulika* is Hindi for an artist's brush.

**The one fixed rule: the story comes first.** Tulika writes it, the creator reads it and approves it, and only then is
any picture made.

**State:** the research is done (26 Dec 2026): tools, filmmaking, AI films, the rules for earning, 3D made by code. The
app itself is not built yet; the first build step waits for the owner's yes.

- **[docs/research.md](docs/research.md)**: what was learned, and the choices that came out of it.
- **[data/filmmaking-playbook.md](data/filmmaking-playbook.md)**: the director's rulebook, 90 rules with reasons, most with a source.
- **[data/earning-rules.md](data/earning-rules.md)**: 27 checks before a film is posted on a channel that earns.
- **[phase0/3d-test](phase0/3d-test/README.md)**: a 10-second 3D shot made only by code, measured on the laptop.
- **[docs/plan.md](docs/plan.md)**: the older plan of 27 Nov 2026 (nine stages, eight phases). The research changes parts of it;
  a new plan is being talked through.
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
