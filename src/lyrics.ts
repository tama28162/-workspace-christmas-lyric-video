export interface LyricLine {
  id: number;
  en: string;
  id_text: string;
  startFrame: number;
  endFrame: number;
}

// 30 FPS Timing (Total 1290 frames = ~43 detik)
export const LYRICS_DATA: LyricLine[] = [
  {
    id: 1,
    en: 'Oh golden boy you shined a light on our home',
    id_text: 'Oh anak emas, kau menerangi rumah kita',
    startFrame: 0,
    endFrame: 120,
  },
  {
    id: 2,
    en: 'And at your best you were magic we were sold',
    id_text: 'Dan saat terbaikmu, kau seperti sihir yang membuat kita terpikat',
    startFrame: 120,
    endFrame: 240,
  },
  {
    id: 3,
    en: "But don't tell em what you told me",
    id_text: 'Tapi jangan beri tahu mereka apa yang kau katakan padaku',
    startFrame: 240,
    endFrame: 345,
  },
  {
    id: 4,
    en: "Don't even tell em that you know me",
    id_text: 'Jangan bahkan beri tahu mereka bahwa kau mengenalku',
    startFrame: 345,
    endFrame: 450,
  },
  {
    id: 5,
    en: 'I would rather burn forever',
    id_text: 'Aku lebih memilih terbakar selamanya',
    startFrame: 450,
    endFrame: 555,
  },
  {
    id: 6,
    en: 'But you should know that I died slow',
    id_text: 'Tapi kau harus tahu bahwa aku mati perlahan',
    startFrame: 555,
    endFrame: 675,
  },
  {
    id: 7,
    en: 'Running through the halls of your haunted home',
    id_text: 'Berlari melalui lorong-lorong rumah berhantu milikmu',
    startFrame: 675,
    endFrame: 810,
  },
  {
    id: 8,
    en: 'And the toughest part is that we both know',
    id_text: 'Dan bagian tersulit adalah kita berdua tahu',
    startFrame: 810,
    endFrame: 930,
  },
  {
    id: 9,
    en: 'What happened to you',
    id_text: 'Apa yang terjadi padamu',
    startFrame: 930,
    endFrame: 1020,
  },
  {
    id: 10,
    en: "Why you're out on your own",
    id_text: 'Mengapa kau sendirian',
    startFrame: 1020,
    endFrame: 1110,
  },
  {
    id: 11,
    en: 'Merry Christmas',
    id_text: 'Selamat Natal',
    startFrame: 1110,
    endFrame: 1185,
  },
  {
    id: 12,
    en: "Please don't call",
    id_text: 'Tolong jangan telepon',
    startFrame: 1185,
    endFrame: 1290,
  },
];

export const TOTAL_FRAMES = LYRICS_DATA[LYRICS_DATA.length - 1].endFrame;
