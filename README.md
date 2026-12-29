# Tulika AI

**An AI filmmaker: a film from an idea.** You give the idea. Tulika writes the story, you read it and say yes, and then it makes the
film: the shots, the pictures, the sound, the edit. **Stories come first;** documentaries, ads and comics follow. *Tulika* is Hindi for an
artist's brush.

**The one fixed rule: the story comes first.** Tulika writes it, the creator reads it and approves it, and only then is
any picture made.

**State:** the research is done (26 Dec 2026): tools, filmmaking, AI films, the rules for earning, 3D made by code. The
app itself is not built yet. The first three steps are written as tasks (the story desk, the rough film, the first film of 60 to 90
seconds) and wait for the owner's yes.

- **[docs/research.md](docs/research.md)**: what was learned, and the choices that came out of it.
- **[data/filmmaking-playbook.md](data/filmmaking-playbook.md)**: the director's rulebook, 90 rules with reasons, most with a source.
- **[data/earning-rules.md](data/earning-rules.md)**: 27 checks before a film is posted on a channel that earns.
- **[phase0/3d-test](phase0/3d-test/README.md)**: a 10-second 3D shot made only by code, measured on the laptop.
- **[docs/plan.md](docs/plan.md)**: the plan. Its first page is today's: the steps of every film, which tool makes which shot, and the
  order of building, stories first. The pages after it are the older details of 27 Nov 2026.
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
