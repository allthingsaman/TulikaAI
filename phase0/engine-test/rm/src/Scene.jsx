// The same markup and moves as the HyperFrames version, driven by Remotion's frame number.
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import map from './map-data.json';
import scene from './scene.json';
import { markup, moves, valuesAt } from './kit.mjs';
import './scene.css';

const HTML = markup(map, scene);
const M = moves(map, scene);
const FONTS = `@font-face{font-family:'Noto Sans Devanagari';src:url('${staticFile('fonts/NotoSansDevanagari.ttf')}');font-weight:100 900}
@font-face{font-family:'Poppins';src:url('${staticFile('fonts/Poppins-ExtraBold.ttf')}');font-weight:800}`;

export const Scene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ref = useRef(null);
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([document.fonts.load("800 40px 'Noto Sans Devanagari'"), document.fonts.load("800 40px 'Poppins'")])
      .then(() => continueRender(handle));
  }, [handle]);
  useLayoutEffect(() => {
    const vals = valuesAt(M, frame / fps);
    for (const sel in vals) {
      const el = ref.current.querySelector(sel);
      const v = vals[sel];
      if ('opacity' in v) el.style.opacity = v.opacity;
      if ('viewBox' in v) el.setAttribute('viewBox', v.viewBox.join(' '));
      if ('dash' in v) el.setAttribute('stroke-dashoffset', v.dash);
      const t = [];
      if ('x' in v || 'y' in v) t.push(`translate(${v.x || 0}px, ${v.y || 0}px)`);
      if ('scale' in v) t.push(`scale(${v.scale})`);
      if ('scaleX' in v) t.push(`scaleX(${v.scaleX})`);
      if (t.length) el.style.transform = t.join(' ');
    }
  }, [frame, fps]);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <style>{FONTS}</style>
      <div ref={ref} dangerouslySetInnerHTML={{ __html: HTML }} />
    </AbsoluteFill>
  );
};
