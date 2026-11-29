import React from 'react';
import {C, FONT} from './tokens';


/** Google's "Thinking…" pill, with four dots chasing in brand tones. */
export const StatusPill: React.FC<{label: string; f: number}> = ({label, f}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, padding: '22px 36px', borderRadius: 999, background: '#fff', boxShadow: '0 0 0 1px rgba(31,31,31,0.08), 0 16px 40px rgba(31,31,31,0.10)', fontFamily: FONT, fontSize: 38, color: C.ink}}>
    <div style={{display: 'flex', gap: 8}}>
      {[C.teal, '#4C8DF6', '#34A853', '#F9AB00'].map((c, i) => (
        <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c, transform: `translateY(${Math.sin((f - i * 4) / 4) * 7}px)`}} />
      ))}
    </div>
    {label}
  </div>
);
