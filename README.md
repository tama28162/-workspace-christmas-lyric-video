# Christmas, Please Don't Call — Lyric Segment (Remotion)

![Thumbnail](docs/thumbnail.png)

2D lyric video built with [Remotion](https://remotion.dev) for Bleachers — "Merry Christmas,
Please Don't Call". Bilingual lyrics (English primary, Indonesian translation) synced to the
studio recording, a flickering street lamp, layered falling snow, and a quiet Christmas-night
skyline. Rendered at 60 fps, 1920×1080.

## Audio

The composition plays the song from the start of the verse via `<Audio startFrom>`. The recording
is licensed material, so it is not committed: place your copy of the track at

```
public/merry-christmas-please-dont-call.mp3
```

If your copy drifts against the lyrics, adjust `AUDIO.latencyMs` in `src/config.ts`.

## Segments

Line timings live in `src/lyrics.ts` as a synced LRC (only sections with verified timestamps are
included). A segment is selected by props — no code changes needed:

```bash
npx remotion render src/index.ts ChristmasPleaseDontCallSegment out/segment.mp4 \
  --props='{"firstLineStartSeconds":82.17,"lineCount":3}'
```

`firstLineStartSeconds` picks the first sung line, `lineCount` how many lines to include; each
line holds until the next vocal entry, and the composition duration is derived automatically.
Translations are attached by exact line text in `TRANSLATIONS` — lines without one render
English-only.

## Commands

```bash
npm install
npm run dev      # Remotion Studio
npm run lint     # eslint + tsc
npm test         # vitest (timing, parser, flicker determinism)
npm run build    # remotion bundle
npm run render   # default segment to out/segment.mp4
```

## Configuration

All magic values live in `src/config.ts`:

- `VIDEO` — fps and resolution; `AUDIO` — file name and playback latency calibration.
- `MUSIC` — song BPM driving the subtle per-beat text pulse.
- `TIMING` — enter/exit/tail, translation delay, last-line hold, outro (in seconds, converted to
  frames from `VIDEO.fps`, so changing the frame rate keeps wall-clock timing).
- `SNOW`, `SKY`, `LAYOUT`, `PALETTE` — scene layers and colors.

The street-lamp flicker (`streetLightFlicker`), snowfall, and star twinkle are deterministic
functions of `useCurrentFrame()` expressed in seconds; the lamp's dropout also casts a soft warm
glow on the current lyric line.
