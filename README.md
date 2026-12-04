# Christmas, Please Don't Call — Lyric Segment (Remotion)

![Thumbnail](docs/thumbnail.png)

2D lyric video built with [Remotion](https://remotion.dev) for Bleachers — "Merry Christmas,
Please Don't Call". Bilingual lyrics (English primary, Indonesian translation) synced to the
studio recording, a flickering street lamp, layered falling snow, and a quiet Christmas-night
skyline. Rendered at 60 fps, 1920×1080 (or 1080×1920 for vertical).

## Audio

The composition plays the song from the start of the verse via `<Audio startFrom>`. The recording
is licensed material, so it is not committed: place your copy of the track at

```
public/merry-christmas-please-dont-call.mp3
```

If your copy drifts against the lyrics, adjust `AUDIO.latencyMs` in `src/config.ts`.

## Segments

Line timings live in `src/lyrics.ts` as an enhanced word-level LRC covering the full song — 52
bilingual lines, every word carrying a verified timestamp from the official word-sync data. A
segment is selected by props — no code changes needed:

```bash
npx remotion render src/index.ts ChristmasPleaseDontCallSegment out/segment.mp4 \
  --props='{"firstLineStartSeconds":82.17,"lineCount":3}'
```

`firstLineStartSeconds` picks the first sung line, `lineCount` how many lines to include; each
line holds until the next vocal entry, and the composition duration is derived automatically.
Translations are attached by exact line text in `TRANSLATIONS` — every bundled line has one.

## Full song

The `ChristmasPleaseDontCallFullSong` composition renders the entire song from the first verse to
the final fade, playing the audio from 0 and showing all 52 lines at their absolute timestamps:

```bash
npm run render:full            # out/full-song.mp4 (h264, crf 18)
npm run subtitles:full         # out/full-song.srt + out/full-song.vtt
npx remotion render src/index.ts ChristmasPleaseDontCallFullSong out/full-song-vertical.mp4 \
  --props='{"format":"portrait"}'
```

The final line holds until the end of the audio (`AUDIO.durationSeconds`) plus the outro fade;
rapid outro lines scale their enter/exit animations to fit their holds.

## Formats

The composition validates its props with a zod schema and picks its layout from the frame size:
`landscape` (1920×1080) or `portrait` (1080×1920). Render the vertical cut with

```bash
npx remotion render src/index.ts ChristmasPleaseDontCallSegment out/segment-vertical.mp4 \
  --props='{"format":"portrait"}'
```

Typography, lamp, and moon scale per format in `FORMATS`; the camera performs a slow push-in over
the segment, and windows fade out one by one as the mood darkens.

## Fonts

Cormorant Garamond (primary) and Inter (secondary) are bundled locally in `public/fonts/` and
registered via `@font-face` in `src/fonts.ts`, gated behind `delayRender` so rendering waits for
the font files — no network requests at render time. Both families are distributed under the SIL
Open Font License (`public/fonts/OFL.txt`).

## Subtitles

`npm run subtitles` writes `out/segment.srt` and `out/segment.vtt` from the same LRC data and
segment resolution the video uses, so cues always match the rendered timing (frame-aligned). Pass
the same props JSON as the renderer to export a different segment:

```bash
npm run subtitles -- '{"firstLineStartSeconds":82.17,"lineCount":3,"format":"landscape"}'
```

Each cue carries the English line with the Indonesian translation underneath.

## Commands

```bash
npm install
npm run dev      # Remotion Studio
npm run lint     # eslint + tsc
npm test         # vitest (timing, parser, subtitles, flicker determinism)
npm run build    # remotion bundle
npm run render   # default segment to out/segment.mp4 (h264, crf 16)
npm run render:full   # whole song to out/full-song.mp4 (h264, crf 18)
npm run subtitles     # SRT + WebVTT to out/
npm run subtitles:full # full-song SRT + WebVTT to out/
npm run visual-check  # render 5 stills and pixel-compare against docs/golden
npm run format:check  # prettier
```

Code is licensed under MIT (`LICENSE`); the bundled fonts keep their SIL OFL notice.

`npm run visual-check` fails when a rendered frame drifts more than 0.5% from its golden image;
regenerate the goldens with `npx remotion still ... --scale=0.5` after an intentional visual
change.

## Configuration

All magic values live in `src/config.ts`:

- `VIDEO` — fps and resolution; `AUDIO` — file name, playback latency calibration, and duration.
- `MUSIC` — song BPM driving the subtle per-beat text pulse.
- `TIMING` — enter/exit/tail, translation delay, last-line hold, outro (in seconds, converted to
  frames from `VIDEO.fps`, so changing the frame rate keeps wall-clock timing).
- `SNOW`, `SKY`, `LAYOUT`, `PALETTE` — scene layers and colors.

The street-lamp flicker (`streetLightFlicker`), snowfall, and star twinkle are deterministic
functions of `useCurrentFrame()` expressed in seconds; the lamp's dropout also casts a soft warm
glow on the current lyric line, and the segment fades to
black across `TIMING.outroSeconds`. Karaoke highlighting is word-accurate: each word brightens at
its LRC timestamp, and lines without word tags fall back to a length-weighted approximation. Lines
that enter less than `lineEnterSeconds + lineExitSeconds` before the next vocal scale their
enter/exit animations down instead of being rejected, so rapid outro lines still render.
