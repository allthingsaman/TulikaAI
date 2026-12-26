// Four still pictures from the finished film (at 1, 4, 7 and 9.5 seconds), next to it in results/.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { HERE } from './tools.mjs';

const film = path.join(HERE, 'results', 'shot-10s.mp4');
for (const t of [1, 4, 7, 9.5]) {
  const out = path.join(HERE, 'results', `still-${String(t).replace('.', '_')}s.jpg`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(t), '-i', film, '-frames:v', '1', '-q:v', '2', out]);
  console.log(out);
}
