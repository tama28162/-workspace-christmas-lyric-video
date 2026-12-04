export type KaraokeWord = {
  text: string;
  startFrame: number;
};

export const spokenWordCount = (words: KaraokeWord[], frame: number): number => {
  let count = 0;
  for (const word of words) {
    if (frame < word.startFrame) {
      break;
    }
    count += 1;
  }
  return count;
};

export const approxSpokenCount = (english: string, frame: number, holdFrames: number): number => {
  const words = english.split(' ');
  const weights = words.map((word) => word.length + 1);
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const spokenProgress = holdFrames > 0 ? Math.min(frame / holdFrames, 1) : 1;
  let count = 0;
  let weightAccumulator = 0;
  for (let index = 0; index < words.length; index += 1) {
    weightAccumulator += weights[index];
    if (weightAccumulator / totalWeight <= spokenProgress + 1e-9) {
      count = index + 1;
    } else {
      break;
    }
  }
  return count;
};
