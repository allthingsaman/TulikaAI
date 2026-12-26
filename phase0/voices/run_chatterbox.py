"""Phase 0 voice test: Chatterbox Multilingual V3 Hindi on the 6 test lines, timed.

Uses the official Hindi demo's loader (vendor/space-hi, MIT, from Resemble AI's Hugging Face Space) and its sample
voice (vendor/hi_f1.flac). Writes results/voices/chatterbox-hi/NN-mood.wav and prints the timings as JSON.
Usage: .venv/bin/python run_chatterbox.py [cuda|cpu]
"""
import json
import sys
import time
from pathlib import Path

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here / 'vendor' / 'space-hi' / 'chatterbox' / 'src'))

import soundfile as sf  # noqa: E402
import torch  # noqa: E402
from chatterbox.tts import ChatterboxTTS  # noqa: E402

device = sys.argv[1] if len(sys.argv) > 1 else 'cuda'
lines = json.loads((here / 'lines.json').read_text(encoding='utf-8'))
ref = here / 'vendor' / 'hi_f1.flac'
out = here.parent / 'results' / 'voices' / ('chatterbox-hi' if device == 'cuda' else 'chatterbox-hi-cpu')
out.mkdir(parents=True, exist_ok=True)

t0 = time.time()
model = ChatterboxTTS.from_pretrained(device)
load = time.time() - t0
rows = []
for i, line in enumerate(lines, 1):
    torch.manual_seed(0)
    t = time.time()
    wav = model.generate(line['text'], audio_prompt_path=str(ref), exaggeration=line['exag'],
                         cfg_weight=0.5, temperature=0.8, language_id='hi')
    if device == 'cuda':
        torch.cuda.synchronize()
    took = time.time() - t
    audio = wav.squeeze().cpu().numpy()
    sf.write(str(out / f'{i:02d}-{line["mood"]}.wav'), audio, model.sr)
    secs = len(audio) / model.sr
    rows.append({'line': i, 'mood': line['mood'], 'audio_s': round(secs, 2), 'made_in_s': round(took, 2),
                 'x_realtime': round(secs / took, 2)})
    print(rows[-1], flush=True)
peak = round(torch.cuda.max_memory_allocated() / 1e9, 2) if device == 'cuda' else None
result = {'model': 'Chatterbox Multilingual V3 Hindi', 'device': device, 'load_s': round(load, 1),
          'gpu_memory_peak_gb': peak, 'lines': rows}
(out / 'timings.json').write_text(json.dumps(result, indent=1), encoding='utf-8')
print(json.dumps(result))
