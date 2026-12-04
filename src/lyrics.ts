export type LrcLine = {
  startSeconds: number;
  text: string;
};

export const LRC = `[ti:Merry Christmas, Please Don't Call]
[ar:Bleachers]
[length:03:22]
[00:05.10]To the tempo of your uptight
[00:07.37]Is the flicker of a street light
[00:10.48]You know this moment, don't ya
[00:13.70]And time is strangely calm now
[00:16.18]'Cause everybody's gone it's
[00:19.41]Just you and your anger
[00:22.07]Oh golden boy don't act like you were kind
[00:27.66]You were mine but you were awful every time
[00:30.78]So don't tell them what you told me
[00:32.88]Don't hold me like you know me
[00:35.99]I would rather burn forever
[01:22.17]Oh golden boy you shined a light on our home
[01:27.35]And at your best you were magic we were sold
[01:30.69]But don't tell em what you told me
[01:32.98]Don't even tell em that you know me
`;

const LRC_LINE_PATTERN = /^\[(\d{1,2}):(\d{1,2}(?:\.\d{1,3})?)\](.+)$/;

export const parseLrc = (lrc: string): LrcLine[] =>
  lrc
    .split('\n')
    .flatMap((raw) => {
      const match = LRC_LINE_PATTERN.exec(raw.trim());
      if (!match) {
        return [];
      }
      return [
        {
          startSeconds: Number(match[1]) * 60 + Number(match[2]),
          text: match[3].trim(),
        },
      ];
    })
    .sort((a, b) => a.startSeconds - b.startSeconds);

export const TRANSLATIONS: Record<string, string> = {
  'Oh golden boy you shined a light on our home': 'Oh anak emas, kau menerangi rumah kita',
  'And at your best you were magic we were sold':
    'Dan saat terbaikmu, kau seperti sihir yang membuat kita terpikat',
  "But don't tell em what you told me": 'Tapi jangan beri tahu mereka apa yang kau katakan padaku',
};

export const translatedLine = (text: string): string | null => TRANSLATIONS[text] ?? null;
