# Christmas, Please Don't Call — Lyric Segment (Remotion)

2D lyric video built with [Remotion](https://remotion.dev) for the last "Oh golden boy" verse of
Bleachers — "Merry Christmas, Please Don't Call". Bilingual lyrics (English primary, Indonesian
translation), a flickering street lamp, falling snow, and a quiet Christmas-night skyline.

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
- `TIMING` — intro, per-line enter/hold/exit/delay, translation delay, outro.
- `SEGMENT` — lyric lines (English + Indonesian) rendered as `<Sequence>`s.
- `SEGMENT_DURATION_IN_FRAMES` is derived from `TIMING` and `SEGMENT`, so the composition length
  always matches the timing data.

The street-lamp flicker (`streetLightFlicker`) and snow/star motion are deterministic functions of
`useCurrentFrame()`, so every render is reproducible.
