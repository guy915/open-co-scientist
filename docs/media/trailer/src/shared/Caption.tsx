import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {TypeLine} from './TypeLine';
import {envelope} from './motion';


/**
 * A caption line over a white band, so it stays legible over the UI below it.
 * Mounted only inside its own window: the band is opaque, so a band left on
 * screen buries the next caption's text. The text is positioned so it paints
 * above the (absolutely positioned) band.
 */
export const Caption: React.FC<{text: string; start: number; end: number}> = ({text, start, end}) => {
  const f = useCurrentFrame();
  if (f < start - 2 || f > end + 12) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', inset: '0 0 auto 0', height: 230, background: 'linear-gradient(#fff 74%, rgba(255,255,255,0))', opacity: envelope(f, start - 2, end + 12, 8, 10)}} />
      <TypeLine text={text} start={start} end={end} size={60} style={{marginTop: 84, position: 'relative'}} />
    </AbsoluteFill>
  );
};
