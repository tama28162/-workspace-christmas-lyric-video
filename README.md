# Merry Christmas, Please Don't Call — Bilingual Lyric Video (Remotion)

Video lirik bilingual (EN/ID) lagu "Merry Christmas, Please Don't Call" yang dibangun dengan **Remotion + React + TypeScript**. Semua aset visual (salju, cahaya lilin/jendela hangat, pergeseran dingin/kebiruan, lorong berbayang) dibuat prosedural murni dengan CSS/SVG — tanpa file gambar atau video eksternal.

- **Format**: Vertikal 1080×1920 (9:16), 30 fps, ~43 detik (1290 frame)

## Menjalankan

```bash
npm install
npm run start
```

Preview interaktif terbuka di Remotion Studio.

## Render MP4 (H.264)

```bash
npx remotion render src/index.ts LyricVideoComposition out/merry-christmas-please-dont-call.mp4 --codec=h264
```

## Integrasi Audio (Opsional)

1. Simpan file audio ke `public/song.mp3`.
2. Buka `src/LyricVideo.tsx` dan aktifkan baris `<Audio src={staticFile('song.mp3')} />`.
3. Sesuaikan `startFrame` / `endFrame` di `src/lyrics.ts` mengikuti timeline vokal di Remotion Studio.
