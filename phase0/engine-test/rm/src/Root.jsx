import { Composition } from 'remotion';
import { Scene } from './Scene';
export const Root = () => <Composition id="Main" component={Scene} durationInFrames={1800} fps={30} width={1920} height={1080} />;
