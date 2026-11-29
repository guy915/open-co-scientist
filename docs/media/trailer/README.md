# Open Co-Scientist — launch film

The 54-second launch film for [Open Co-Scientist](https://open-coscientist.com), built with
[Remotion](https://www.remotion.dev) (React → MP4). [Watch the finished film on YouTube](https://www.youtube.com/watch?v=Wnhe8a8kKc0).

Material 3 Expressive shapes and big type, with the real app, cut to the soundtrack of Google's
[Gemini Omni trailer](https://www.youtube.com/watch?v=KUyRq7szZsM). Scenes are placed in beats of
that track (`src/launch/beats.ts`), so every cut, word swap and stutter lands on the music, and the
biggest visual hits sit on its bass drop-outs. Its grammar is the trailer's: a title over hard-cut
macro frames, a verb on a full-bleed frame and then what it does, one word swapping on the beat, a
cut-per-beat montage, a wordmark that blurs away before the final hit.

Sound design (`scripts/sfx.py` → `public/sfx/`) is a layer of dry, transient-first effects —
key clicks, the mouse click, tuned pops, swishes, a collision, a bell — tuned to the track's key
(B-flat major pentatonic). Each effect sits in the same scene as the motion it belongs to, so a
retimed scene carries its sounds along. `renders/…-Launch-effects-only.mp4` plays them without
the music, at their level in the mix.

The finished MP4s and Google’s soundtrack are kept outside this repository. For a
local render, `scripts/fetch_soundtrack.sh` puts the recording in the ignored
`public/audio/` directory. The recording retains its own rights.

## Build

Run these commands from `docs/media/trailer/`. Install Node.js, Blender, FFmpeg,
uv and yt-dlp, and generate the flask frames with the Blender command below
before rendering.

```bash
npm ci
scripts/fetch_soundtrack.sh  # the music (needs yt-dlp), once
scripts/render.sh            # 1080p film and its effects-only cut -> renders/
uv run --with numpy python scripts/render_master.py  # the upload master: 4K, 60 fps, motion blur (~1 h)
npm run studio               # live preview / scrubbing
```

- `src/launch/` — the film's scenes; `src/shared/` — the primitives they use (type reveals, lockup,
  floating UI card, prompt box, Elo chart, the app's MD3 shapes in `md3_shapes.ts`).
- `public/ui/` — real screens captured from production by `scripts/capture_ui.mjs` (demo run 285b7684). The demo run has since been replaced
  in production, so use these archived screenshots to reproduce the film.
- `public/hero/` — the 3D glass flask (gitignored, 54 MB). Regenerate with
  `/Applications/Blender.app/Contents/MacOS/Blender -b -P blender/hero_flask.py -- "$PWD/public/hero" 120 1000 32`.
- `scripts/render_master.py` — the YouTube master. The film is authored at 30 fps; `Launch-Master`
  (`src/launch/Master.tsx`) renders it at any time, so the script renders each 60 fps frame several
  times across a 180° shutter and averages them, spending samples only where the picture moves.
- `scripts/frames.sh`, `scripts/sheet.sh` — contact sheets of a render, for review.
- `renders/` — the tracked YouTube thumbnail and ignored local outputs (the 1080p film,
  its effects-only cut, and the 4K60 master). Regenerate the thumbnail with
  `npx remotion still src/index.ts Thumbnail renders/Open-Co-Scientist-Launch-Thumbnail.png --scale=2`.

Numbers on screen come from the demo run: 15 ideas, 21 matches, top Elo 1386.
The bundled Google Sans and Google Sans Code fonts are distributed under their
respective SIL Open Font Licenses in `public/fonts/`.
