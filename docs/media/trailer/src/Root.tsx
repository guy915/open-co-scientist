import React from 'react';
import {Composition} from 'remotion';
import {LAUNCH_FRAMES, Launch} from './launch/Launch';
import {Thumbnail} from './launch/Macro';
import {MASTER_FPS, MASTER_TIMES, Master} from './launch/Master';
import {FPS} from './shared/motion';

const base = {fps: FPS, width: 1920, height: 1080} as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Launch" component={Launch} durationInFrames={LAUNCH_FRAMES} {...base} />
    <Composition
      id="Launch-Master"
      component={Master}
      defaultProps={{times: MASTER_TIMES}}
      calculateMetadata={({props}) => ({fps: MASTER_FPS, durationInFrames: props.times.length})}
      durationInFrames={1}
      {...base}
    />
    {/* Frames past the end clamp, so it runs long enough for the frame its title freezes on. */}
    <Composition id="Thumbnail" component={Thumbnail} durationInFrames={60} {...base} />
  </>
);
