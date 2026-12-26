# Tulika AI, Phase 0: test results

A laptop with a 4 GB graphics card (RTX 3050) and 14 GB of memory, on Linux. Tested on 27 Nov 2026.

## 1. The animation engine

**The test:** the same 60-second map scene, "How Persia became Iran", made in both engines. It has:
- a Hindi title;
- a map made from real country borders, with the camera zooming in on Iran;
- 5 cities that pop in with Hindi names;
- a route that draws itself;
- a timeline with 4 dates;
- the name changing from फ़ारस to ईरान;
- a quote card;
- a fade to black.

Both engines get the same map, look and moves, written once as data (`engine-test/shared/`). That is how Tulika's "code
kits" will work.

| | HyperFrames 0.9.102 | Remotion 4.0.547 |
|---|---|---|
| Time to render 60 s of 1080p at 30 frames a second | **44.5 s** | 46.4 s |
| Memory used at most | 1.9 GB | 2.0 GB |
| Hindi letters (nukta, joined letters) | correct | correct |
| File | `engine-hyperframes.mp4` (4.8 MB) | `engine-remotion.mp4` (3.2 MB) |
| Licence | Apache 2.0 | free for one person; a company of 4+ pays |
| Checks Claude can use | lint, still frames, a contact sheet | still frames |

**The winner is HyperFrames.**
- The plan's rule was: "HyperFrames wins unless it is more than about 2× slower". It is not slower.
- Both render faster than real time on this laptop.
- Its usage reporting is switched off (`hyperframes telemetry disable`).
- One small difference: Remotion picked another font for the English words; HyperFrames used the one we set.

**Claude usage:** the test took about 4.8M tokens in all, across 25 steps. Of that, only about 38k tokens were written
by Claude. The rest was the very long conversation being read again at every step.
- **Lesson for Tulika:** build each part in a fresh, short session or helper.
- **What a scene costs once a kit exists:** a new map scene is only its data (a short JSON list), so it costs very
  little.

## 2. Voices

**The 6 test lines** (`voices/lines.json`): calm, excited, sad, Hinglish, numbers and dates, and suspense. They are the
same lines for every model.

### Chatterbox Multilingual V3 Hindi (MIT): done
- **Where to listen:** `voices/chatterbox-hi/01-calm.wav` ... `06-suspense.wav`.
- **The voice:** cloned from Resemble AI's own Hindi sample voice (`voices/vendor/hi_f1.flac`, 5 s).
- **Your voice comes later:** it will be cloned from your own 10-15 s recording.

| | Result |
|---|---|
| Speed on the RTX 3050 | **about 1.4× faster than real time** once loaded (a 7-second line takes about 5 s). The first line, with warm-up, took 15 s |
| Graphics memory | 3.6 GB of the 4 GB card: it fits, just |
| Laptop memory | up to 2.9 GB |
| First start | 141 s (most of it the 3.2 GB download; later starts are much shorter) |
| Words, checked by speech-to-text | 4 of 6 lines came back word-perfect; see the note below |

- **Numbers:** "21 मार्च" came back as "22 मार्च", and "नौरोज़" came back as "9 रोज".
  - It may be the speech-to-text mishearing, but numbers are a known weak spot.
  - **So Tulika writes numbers as words before making the voice** ("इक्कीस मार्च उन्नीस सौ पैंतीस").
- **The watermark:** every file carries Resemble AI's hidden audio watermark (Perth). You can't hear it, but it marks
  the audio as AI-made.
- **The company:** Resemble stopped supporting Chatterbox in August 2026. The model is still open (MIT), but it gets no
  more fixes.
- **What only you can judge:** listen to how natural it sounds and how well it shows the moods.

### IndicF5 and Indic Parler-TTS: waiting
Both need a free Hugging Face account. You click "agree" once on each model's page, and then log in on the laptop.

### Your reading speed: waiting
Record yourself reading the 6 lines in `voices/lines.json`, in your normal narration voice. Any phone recording is fine.

## 3. Music: waiting for disk space
ACE-Step 1.5 needs about 10 GB of disk. (The voice test took 7.2 GB for its software and 3.2 GB for the Hindi model.)
