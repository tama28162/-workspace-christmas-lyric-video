# Christmas, Please Don't Call — Lyric Segment (Remotion)

2D lyric video built with [Remotion](https://remotion.dev) for the last "Oh golden boy" verse of
Bleachers — "Merry Christmas, Please Don't Call". Bilingual lyrics (English primary, Indonesian
translation) synced to the studio recording, a flickering street lamp, falling snow, and a quiet
Christmas-night skyline. Rendered at 60 fps, 1920×1080.

## Audio

The composition plays the song from the start of the verse via `<Audio startFrom>`. The recording
is licensed material, so it is not committed: place your copy of the track at

```
public/merry-christmas-please-dont-call.mp3
```

Line timings in `SEGMENT` use the synced lyrics of the single (3:22). If your copy differs, adjust
the `startSeconds` values per line and `AUDIO_START_FRAME` follows automatically.

## Commands

```bash
npm install
npm run dev      # Remotion Studio
npm run lint     # eslint + tsc
npm run build    # remotion bundle
npx remotion render src/index.ts ChristmasPleaseDontCallSegment out/segment.mp4
```

## Timing

All magic values live in `src/config.ts`:

- `VIDEO` — fps and resolution.
- `TIMING` — per-line enter/exit/tail, translation delay, last-line hold, outro (defined in
  seconds and converted to frames from `VIDEO.fps`).
- `SEGMENT` — lyric lines (English + Indonesian + `startSeconds`) rendered as `<Sequence>`s; each
  line holds until the next line's vocal entry.
- `SEGMENT_DURATION_IN_FRAMES` is derived from `TIMING` and `SEGMENT`, so the composition length
  always matches the timing data.

The street-lamp flicker (`streetLightFlicker`), snowfall, and star twinkle are deterministic
functions of `useCurrentFrame()` expressed in seconds, so every render is reproducible and
frame-rate independent.
