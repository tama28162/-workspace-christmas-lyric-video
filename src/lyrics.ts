export type LrcWord = {
  text: string;
  startSeconds: number;
};

export type LrcLine = {
  startSeconds: number;
  text: string;
  words: LrcWord[];
};

// Word timestamps from the lrclib word-sync entry for this master (offset 0,
// verified by spectral fingerprint against the bundled audio), with the
// rendered segment lines calibrated to the verified 82.17/87.35/90.69/92.98 starts.
export const LRC = `
[ti:Merry Christmas, Please Don't Call]
[ar:Bleachers]
[length:03:19]
[00:05.27]<00:05.27>To <00:05.46>the <00:05.66>tempo <00:05.98>of <00:06.20>your <00:06.60>uptight
[00:07.23]<00:07.23>Is <00:07.31>the <00:07.49>flicker <00:07.94>of <00:08.18>a <00:08.38>street <00:08.58>light
[00:10.70]<00:10.70>You <00:10.73>know <00:10.81>this <00:10.93>moment <00:12.04>don't <00:12.24>ya
[00:13.97]<00:13.97>And <00:14.08>time <00:14.30>is <00:14.38>strangely <00:15.02>calm <00:15.65>now
[00:16.15]<00:16.15>'Cause <00:16.33>everybody's <00:17.05>gone <00:18.02>it's
[00:18.46]<00:18.46>Just <00:18.88>you <00:19.16>and <00:19.45>your <00:20.15>anger
[00:21.90]<00:21.90>Oh <00:21.94>golden <00:22.53>boy <00:23.61>don't <00:24.28>act <00:24.55>like <00:24.76>you <00:25.03>were <00:25.56>kind
[00:27.65]<00:27.65>You <00:27.75>were <00:27.93>mine <00:28.40>but <00:28.56>you <00:28.70>were <00:28.85>awful <00:29.23>every <00:29.68>time
[00:30.81]<00:30.81>So <00:31.04>don't <00:31.37>tell <00:31.49>them <00:31.74>what <00:31.92>you <00:32.11>told <00:32.26>me
[00:33.17]<00:33.17>Don't <00:33.31>hold <00:33.53>me <00:33.88>like <00:34.17>you <00:34.48>know <00:34.77>me
[00:35.81]<00:35.81>I <00:35.89>would <00:36.22>rather <00:36.72>burn <00:37.71>forever
[00:39.56]<00:39.56>But <00:39.69>you <00:39.85>should <00:40.19>know <00:41.41>that <00:41.67>I <00:41.77>died <00:42.34>slow
[00:43.88]<00:43.88>Running <00:44.59>through <00:45.08>the <00:45.41>halls <00:45.94>of <00:46.09>your <00:46.39>haunted <00:47.04>home
[00:48.09]<00:48.09>And <00:48.29>the <00:48.53>toughest <00:48.90>part <00:49.87>is <00:50.00>that <00:50.29>we <00:50.57>both <00:51.00>know
[00:52.17]<00:52.17>What <00:52.75>happened <00:53.38>to <00:53.60>you
[00:54.40]<00:54.40>Why <00:54.60>you're <00:54.98>out <00:55.26>on <00:55.45>your <00:55.81>own
[00:56.93]<00:56.93>Merry <00:57.34>Christmas, <00:58.67>please <00:59.44>don't <00:59.81>call
[01:05.01]<01:05.01>You <01:05.10>really <01:05.47>left <01:05.65>me <01:05.79>on <01:05.89>the <01:05.99>line <01:06.82>kid
[01:07.91]<01:07.91>Holding <01:08.22>all <01:08.37>your <01:08.70>baggage
[01:10.49]<01:10.49>You <01:10.58>know <01:10.80>I'm <01:11.17>not <01:11.65>your <01:12.22>father
[01:13.80]<01:13.80>Who <01:13.96>says <01:14.26>welcome <01:14.78>to <01:14.99>your <01:15.26>uptight
[01:15.95]<01:15.95>While <01:16.14>it <01:16.23>flickers <01:16.46>like <01:16.68>a <01:16.81>street <01:17.01>light
[01:18.96]<01:18.96>He <01:19.07>flickers <01:19.37>through <01:20.32>your <01:20.75>damage
[01:22.17]<01:22.17>Oh <01:22.23>golden <01:22.53>boy <01:23.53>you <01:23.73>shined <01:24.08>a <01:24.22>light <01:24.52>on <01:24.72>our <01:25.17>home
[01:27.35]<01:27.35>And <01:27.50>at <01:27.70>your <01:27.95>best <01:28.20>you <01:28.51>were <01:28.86>magic <01:29.13>we <01:29.40>were <01:29.75>sold
[01:30.69]<01:30.69>But <01:30.77>don't <01:30.99>tell <01:31.10>em <01:31.22>what <01:31.42>you <01:31.64>told <01:31.80>me
[01:32.98]<01:32.98>Don't <01:33.09>even <01:33.23>tell <01:33.39>em <01:33.54>that <01:33.79>you <01:34.14>know <01:34.46>me
[01:35.62]<01:35.62>I <01:35.72>would <01:36.23>rather <01:36.75>burn <01:37.68>forever
[01:39.53]<01:39.53>But <01:39.62>you <01:39.94>should <01:40.51>know <01:41.48>that <01:41.99>I <01:42.23>died <01:42.68>slow
[01:44.08]<01:44.08>Running <01:44.79>through <01:45.29>the <01:45.66>halls <01:46.26>of <01:46.48>your <01:46.74>haunted <01:47.38>home
[01:48.03]<01:48.03>And <01:48.14>the <01:48.33>toughest <01:49.04>part <01:49.59>is <01:49.86>that <01:50.13>we <01:50.38>both <01:50.83>know
[01:52.00]<01:52.00>What <01:52.58>happened <01:53.28>to <01:53.41>you
[01:53.92]<01:53.92>Why <01:54.10>you're <01:54.45>out <01:54.65>on <01:54.97>your <01:55.23>own
[01:57.03]<01:57.03>Merry <01:57.58>Christmas, <01:58.88>please <01:59.34>don't <01:59.79>call
[02:04.59]<02:04.59>One <02:04.71>ticket <02:05.38>out <02:05.79>of <02:06.24>your <02:06.52>heavy <02:06.99>gaze
[02:08.37]<02:08.37>I <02:08.40>want <02:08.60>one <02:09.25>ticket <02:09.78>off <02:09.96>of <02:10.23>your <02:10.70>carousel
[02:12.25]<02:12.25>I <02:12.31>want <02:12.66>one <02:13.40>ticket <02:13.86>out <02:14.06>of <02:14.26>your <02:14.76>heavy <02:15.31>gaze
[02:16.59]<02:16.59>I <02:16.63>want <02:17.39>one <02:18.00>ticket <02:18.50>off <02:18.80>of <02:18.97>your <02:19.62>carousel
[02:22.23]<02:22.23>But <02:22.34>you <02:22.59>should <02:23.19>know <02:24.34>that <02:24.78>I <02:24.93>die <02:25.18>slow
[02:26.87]<02:26.87>Running <02:27.22>through <02:27.73>the <02:27.93>halls <02:28.52>of <02:28.77>your <02:29.10>haunted <02:29.63>home
[02:30.97]<02:30.97>And <02:31.11>the <02:31.30>toughest <02:31.87>part <02:32.58>is <02:32.78>that <02:33.02>we <02:33.23>both <02:33.77>know
[02:34.85]<02:34.85>What <02:35.38>happened <02:36.05>to <02:36.23>you
[02:36.64]<02:36.64>Why <02:36.83>you're <02:37.15>out <02:37.35>on <02:37.60>your <02:37.95>own
[02:40.15]<02:40.15>Merry <02:40.58>Christmas
[02:41.85]<02:41.85>Please <02:42.38>don't <02:42.98>call
[02:44.74]<02:44.74>Merry <02:44.85>Christmas
[02:46.07]<02:46.07>I'm <02:46.27>not <02:46.45>yours <02:46.90>at <02:47.25>all
[02:48.90]<02:48.90>Merry <02:49.09>Christmas
[02:50.40]<02:50.40>Please <02:50.99>don't <02:51.44>call <02:52.33>me
[02:54.66]<02:54.66>Please <02:55.31>don't <02:55.87>call <02:56.29>me
[02:59.37]<02:59.37>Please <03:00.10>don't <03:00.57>call <03:01.05>me
[03:03.51]<03:03.51>Please <03:04.14>don't <03:04.67>call <03:05.19>me
`;

const LRC_LINE_PATTERN = /^\[(\d{1,2}):(\d{1,2}(?:\.\d{1,3})?)\](.+)$/;
const LRC_TAG_PATTERN = /<\d{1,2}:\d{1,2}(?:\.\d{1,3})?>/g;
const LRC_WORD_PATTERN = /<(\d{1,2}):(\d{1,2}(?:\.\d{1,3})?)>([^\s<]+)/g;

export const parseLrc = (lrc: string): LrcLine[] =>
  lrc
    .split('\n')
    .flatMap((raw) => {
      const match = LRC_LINE_PATTERN.exec(raw.trim());
      if (!match) {
        return [];
      }
      const text = match[3].replace(LRC_TAG_PATTERN, ' ').replace(/\s+/g, ' ').trim();
      const taggedWords = [...match[3].matchAll(LRC_WORD_PATTERN)].map((wordMatch) => ({
        startSeconds: Number(wordMatch[1]) * 60 + Number(wordMatch[2]),
        text: wordMatch[3],
      }));
      const words =
        taggedWords.length > 0 && taggedWords.length === text.split(' ').length ? taggedWords : [];
      return [
        {
          startSeconds: Number(match[1]) * 60 + Number(match[2]),
          text,
          words,
        },
      ];
    })
    .sort((a, b) => a.startSeconds - b.startSeconds);

export const TRANSLATIONS: Record<string, string> = {
  'To the tempo of your uptight': 'Dengan irama keteganganmu',
  'Is the flicker of a street light': 'Adalah kedipan lampu jalan',
  "You know this moment don't ya": 'Kau tahu momen ini, kan?',
  'And time is strangely calm now': 'Dan waktu terasa aneh tenang sekarang',
  "'Cause everybody's gone it's": 'Karena semua orang sudah pergi, ini',
  'Just you and your anger': 'Hanya kau dan amarahmu',
  "Oh golden boy don't act like you were kind": 'Oh anak emas, jangan berpura-pura kau baik',
  'You were mine but you were awful every time': 'Kau milikku, tapi kau selalu menyebalkan',
  "So don't tell them what you told me": 'Jadi jangan beri tahu mereka apa yang kau katakan padaku',
  "Don't hold me like you know me": 'Jangan peluk aku seolah kau mengenalku',
  'I would rather burn forever': 'Aku lebih memilih terbakar selamanya',
  'But you should know that I died slow': 'Tapi kau harus tahu bahwa aku mati perlahan',
  'Running through the halls of your haunted home':
    'Berlari melalui lorong-lorong rumah berhantu milikmu',
  'And the toughest part is that we both know': 'Dan bagian tersulit adalah kita berdua tahu',
  'What happened to you': 'Apa yang terjadi padamu',
  "Why you're out on your own": 'Mengapa kau sendirian',
  "Merry Christmas, please don't call": 'Selamat Natal, tolong jangan telepon',
  'You really left me on the line kid': 'Kau benar-benar membiarkanku terjebak, nak',
  'Holding all your baggage': 'Membawa semua bebanmu',
  "You know I'm not your father": 'Kau tahu aku bukan ayahmu',
  'Who says welcome to your uptight': 'Yang berkata selamat datang di keteganganmu',
  'While it flickers like a street light': 'Sementara itu kedip seperti lampu jalan',
  'He flickers through your damage': 'Dia berkelip melalui kerusakanmu',
  'Oh golden boy you shined a light on our home': 'Oh anak emas, kau menerangi rumah kita',
  'And at your best you were magic we were sold':
    'Dan saat terbaikmu, kau seperti sihir yang membuat kita terpikat',
  "But don't tell em what you told me": 'Tapi jangan beri tahu mereka apa yang kau katakan padaku',
  "Don't even tell em that you know me": 'Jangan bahkan beri tahu mereka bahwa kau mengenalku',
  'One ticket out of your heavy gaze': 'Satu tiket keluar dari tatapan beratmu',
  'I want one ticket off of your carousel': 'Aku ingin satu tiket keluar dari karuselmu',
  'I want one ticket out of your heavy gaze': 'Aku ingin satu tiket keluar dari tatapan beratmu',
  'But you should know that I die slow': 'Tapi kau harus tahu bahwa aku mati perlahan',
  'Merry Christmas': 'Selamat Natal',
  "Please don't call": 'Tolong jangan telepon',
  "I'm not yours at all": 'Aku sama sekali bukan milikmu',
  "Please don't call me": 'Tolong jangan telepon aku',
};

export const translatedLine = (text: string): string | null => TRANSLATIONS[text] ?? null;
